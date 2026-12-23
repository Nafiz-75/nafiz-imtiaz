// PRD section 6 publishing tests, run against a temporary copy of the content.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { loadProjects, cardData } from '../build/content.mjs'

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'))
for (const d of ['content', 'public/projects']) fs.cpSync(d, path.join(tmp, d), { recursive: true })
const file = (slug) => path.join(tmp, 'content/projects', `${slug}.md`)
const original = fs.readFileSync(file('hotel-cancellations'), 'utf8')
let failed = 0
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failed++ }
const live = () => loadProjects(tmp).projects.filter((p) => p.status === 'published')

check(loadProjects(tmp, { strict: true }).projects.length === 4 && !live().length, 'launch: four previews, none live')

// A published entry with missing evidence must be rejected, and never render as live.
fs.writeFileSync(file('hotel-cancellations'), original.replace('status: planned', 'status: published'))
let threw = false
try { loadProjects(tmp, { strict: true }) } catch { threw = true }
check(threw && !live().length, 'incomplete published entry fails the build and stays a preview')

// Complete entry (placeholder text, only inside this throwaway copy).
fs.writeFileSync(path.join(tmp, 'public/projects/hotel-cancellations/report.pdf'), '%PDF-test')
fs.writeFileSync(file('hotel-cancellations'), original
  .replace('status: planned', 'status: published').replace('coverKind: illustration', 'coverKind: report')
  .replace('finding: null', 'finding: "Test fixture only."').replace('reportPdf: null', 'reportPdf: "/projects/hotel-cancellations/report.pdf"')
  + '\n## Decision\n' + 'Test fixture body. '.repeat(30))
const { projects } = loadProjects(tmp, { strict: true })
check(live().length === 1 && projects[0].slug === 'hotel-cancellations', 'publishing one entry makes exactly one live card, listed first')
check(!JSON.stringify(cardData(projects)).includes('Test fixture body'), 'case study body is not shipped in client data')

fs.writeFileSync(file('hotel-cancellations'), original)
check(!live().length, 'back to planned removes the route')
fs.writeFileSync(file('fifth'), original.replace('order: 2', 'order: 5'))
check(loadProjects(tmp).projects.length === 5, 'a fifth file adds a card with no layout edit')
fs.writeFileSync(file('fifth'), original.replace('status: planned', 'status: hidden'))
check(loadProjects(tmp).projects.length === 4, 'hidden entries are absent')

fs.rmSync(tmp, { recursive: true, force: true })
process.exit(failed ? 1 : 0)
