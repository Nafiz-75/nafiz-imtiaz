// Bakes each page's HTML + CSS into dist/ and writes published case studies.
// Set SITE_URL to add canonical links, social image and sitemap.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadProjects } from '../build/content.mjs'
import { casePage, esc } from '../build/case-page.mjs'

const root = process.cwd(), dist = path.join(root, 'dist')
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '')
const { render, pages } = await import(pathToFileURL(path.join(root, '.ssr/entry-server.js')))

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const link = template.match(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/)
if (!link) throw new Error('stylesheet not found')
const css = fs.readFileSync(path.join(dist, link[1]), 'utf8')
const cssAt = (prefix) => `<style>${css.replace(/url\((["']?)\.\//g, `url($1${prefix}assets/`)}</style>`
const font = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^inter-latin-wght-normal.*woff2$/.test(f))

for (const [id, meta] of Object.entries(pages)) {
  const up = id === 'home' ? '' : '../'
  const rel = up || './'
  const url = id === 'home' ? `${siteUrl}/` : `${siteUrl}/${id}/`
  const seo = siteUrl ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${siteUrl}/og.jpg"><meta name="twitter:card" content="summary_large_image">` : ''
  let html = template
    .replace(link[0], () => `<link rel="preload" href="${rel}assets/${font}" as="font" type="font/woff2" crossorigin>${cssAt(rel)}${seo}`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_m, a) => `${a}${esc(meta.description)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, (_m, a) => `${a}${esc(meta.title)}"`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${id}" data-root="${up}">${render(id, up)}</div>`)
  if (up) html = html.replace(/(src|href)="\.\//g, '$1="../').replace(/href="(favicon[^"]*|apple-touch-icon\.png)"/g, 'href="../$1"')
  const dir = id === 'home' ? dist : path.join(dist, id)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}

const { projects } = loadProjects(root, { strict: true })
const live = projects.filter((p) => p.status === 'published')
for (const p of live) {
  fs.mkdirSync(path.join(dist, 'projects', p.slug), { recursive: true })
  fs.writeFileSync(path.join(dist, 'projects', p.slug, 'index.html'), casePage(p, { head: cssAt('../../'), siteUrl }))
}
// Unpublished work ships its preview cover only; hidden work ships nothing.
const pub = path.join(dist, 'projects')
for (const slug of fs.existsSync(pub) ? fs.readdirSync(pub) : []) {
  const p = projects.find((x) => x.slug === slug)
  if (!p) fs.rmSync(path.join(pub, slug), { recursive: true, force: true })
  else if (p.status !== 'published')
    for (const f of fs.readdirSync(path.join(pub, slug))) if (`/projects/${slug}/${f}` !== p.cover) fs.rmSync(path.join(pub, slug, f), { recursive: true, force: true })
}
if (siteUrl) {
  const urls = [...Object.keys(pages).map((id) => (id === 'home' ? '/' : `/${id}/`)), ...live.map((p) => `/projects/${p.slug}/`)]
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${siteUrl}${u}</loc></url>`).join('')}</urlset>`)
}
fs.rmSync(path.join(root, '.ssr'), { recursive: true, force: true })
console.log(`prerendered: ${Object.keys(pages).length} pages + ${live.length} case studies`)
