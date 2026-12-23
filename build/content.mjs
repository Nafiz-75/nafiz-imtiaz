// Reads content/projects/*.md, validates them and returns only what may be published.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const STATUSES = ['planned', 'in-progress', 'published', 'hidden']
const isUrl = (v) => typeof v === 'string' && /^https:\/\/[^\s"']+\.[^\s"']+/.test(v)
const inPublic = (root, v) => typeof v === 'string' && v.startsWith('/') && !v.includes('..') && fs.existsSync(path.join(root, 'public', v))

export function loadProjects(root, { strict = false } = {}) {
  const dir = path.join(root, 'content/projects')
  const errors = [], projects = []
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const slug = file.slice(0, -3)
    const { data: d, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
    const bad = []
    if (!STATUSES.includes(d.status)) bad.push(`status must be one of ${STATUSES.join(', ')}`)
    if (d.status === 'hidden') { if (!bad.length) continue }
    for (const k of ['title', 'question']) if (!d[k]) bad.push(`missing ${k}`)
    if (!Number.isFinite(d.order)) bad.push('order must be a number')
    if (!Array.isArray(d.tools) || !d.tools.length) bad.push('tools must be a non-empty list')
    if (!inPublic(root, d.cover)) bad.push(`cover not found in public/: ${d.cover}`)
    for (const k of ['repository', 'dashboard']) if (d[k] && !isUrl(d[k])) bad.push(`${k} must be a full https URL`)
    if (d.reportPdf && !inPublic(root, d.reportPdf)) bad.push(`reportPdf not found in public/: ${d.reportPdf}`)
    if (d.status === 'published') {
      if (content.trim().length < 400) bad.push('published entries need a substantive case study body')
      if (!d.finding) bad.push('published entries need a checked finding')
      if (d.coverKind !== 'report') bad.push('published entries need a real report image (coverKind: report)')
      if (!d.repository && !d.dashboard && !d.reportPdf) bad.push('published entries need a repository, dashboard or reportPdf')
    }
    if (bad.length) errors.push(...bad.map((m) => `content/projects/${file}: ${m}`))
    // An incomplete entry never produces a live card: outside strict builds it renders as a preview.
    const status = bad.length ? (d.status === 'in-progress' ? 'in-progress' : 'planned') : d.status
    const live = status === 'published'
    projects.push({
      slug, status, order: d.order ?? 999, title: d.title ?? slug, question: d.question ?? '',
      tools: Array.isArray(d.tools) ? d.tools.map(String) : [], cover: d.cover ?? '',
      coverKind: d.coverKind ?? 'illustration', coverAlt: d.coverAlt ?? '', label: d.label ?? '', theme: d.theme ?? 'blue', featured: live && !!d.featured,
      ...(live && {
        finding: d.finding, repository: d.repository || null, dashboard: d.dashboard || null,
        dashboardLabel: d.dashboardLabel || 'View public dashboard', reportPdf: d.reportPdf || null,
        html: marked.parse(content),
      }),
    })
  }
  if (strict && errors.length) throw new Error(`Invalid project content:\n  ${errors.join('\n  ')}`)
  const rank = (p) => (p.status === 'published' ? (p.featured ? 0 : 1) : 2)
  projects.sort((a, b) => rank(a) - rank(b) || a.order - b.order)
  return { projects, errors }
}

// Card data only: case-study bodies never enter the client bundle.
export const cardData = (projects) => projects.map(({ html, ...p }) => p)
