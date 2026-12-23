// Bakes the page HTML + CSS into dist/index.html and writes published case studies.
// Set SITE_URL (e.g. https://user.github.io/repo) to add canonical links, social image and sitemap.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadProjects } from '../build/content.mjs'
import { casePage } from '../build/case-page.mjs'

const root = process.cwd(), dist = path.join(root, 'dist')
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '')
const { render } = await import(pathToFileURL(path.join(root, '.ssr/entry-server.js')))

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const href = html.match(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/)
if (!href) throw new Error('stylesheet not found')
const css = fs.readFileSync(path.join(dist, href[1]), 'utf8')
const cssAt = (prefix) => `<style>${css.replace(/url\((["']?)\.\//g, `url($1${prefix}assets/`)}</style>`
const font = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^inter-latin-wght-normal.*woff2$/.test(f))
const seo = siteUrl ? `<link rel="canonical" href="${siteUrl}/"><meta property="og:url" content="${siteUrl}/"><meta property="og:image" content="${siteUrl}/img/portrait-cut-862.webp">` : ''

html = html
  .replace(href[0], () => `<link rel="preload" href="./assets/${font}" as="font" type="font/woff2" crossorigin>${cssAt('./')}${seo}`)
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
fs.writeFileSync(path.join(dist, 'index.html'), html)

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
  const urls = ['/', ...live.map((p) => `/projects/${p.slug}/`)].map((u) => `<url><loc>${siteUrl}${u}</loc></url>`).join('')
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
}
fs.rmSync(path.join(root, '.ssr'), { recursive: true, force: true })
console.log(`prerendered: home + ${live.length} case studies`)
