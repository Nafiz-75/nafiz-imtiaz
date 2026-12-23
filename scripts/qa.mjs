// Browser checks against the production build (or QA_URL). Usage: npm run build && npm run qa
import { preview } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'

const out = '.shots'; fs.mkdirSync(out, { recursive: true })
const server = process.env.QA_URL ? null : await preview({ preview: { port: 4317 } })
const url = process.env.QA_URL || server.resolvedUrls.local[0]
const browser = await chromium.launch()
let failed = 0
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failed++ }
const PAGES = { home: '', work: 'work/', experience: 'experience/', profile: 'profile/', contact: 'contact/' }
const links = new Set()

for (const width of [320, 390, 768, 1024, 1122, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 800 : 900 }, hasTouch: width < 768 })
  const errors = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`))
  for (const [name, path] of Object.entries(PAGES)) {
    await page.goto(url + path, { waitUntil: 'networkidle' })
    // Scroll through so lazy images load and entrances finish.
    for (let y = 0; y < await page.evaluate(() => document.body.scrollHeight); y += 500) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(90) }
    await page.waitForTimeout(1200)
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForTimeout(300)
    if ([390, 768, 1122, 1440].includes(width)) await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true })
    const r = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
      inert: document.querySelectorAll('.pcard:not(.pcard--live) a, .pcard:not(.pcard--live) button').length,
      hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.href),
    }))
    r.hrefs.forEach((h) => h.startsWith(url) && links.add(h.split('#')[0]))
    check(r.over <= 0 && !r.broken.length && !r.inert, `${width}px ${name}: overflow ${r.over}, broken images ${r.broken.length}, links in previews ${r.inert}`)
  }
  if (width === 390) {
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.click('.head__menu'); await page.waitForTimeout(700)
    await page.screenshot({ path: `${out}/menu-390.png` })
    await page.keyboard.press('Escape')
    check(await page.waitForSelector('.menu', { state: 'detached', timeout: 4000 }).then(() => true, () => false), 'mobile menu opens and closes')
  }
  check(!errors.length, `${width}px: no console errors ${errors.slice(0, 4).join(' | ')}`)
  await page.close()
}
for (const link of links) {
  const res = await fetch(link)
  if (!res.ok) check(false, `link ${link} -> ${res.status}`)
}
check(links.size >= 8, `${links.size} internal links, CV and certificates resolve`)

const page = await browser.newPage({ viewport: { width: 390, height: 800 } })
const cdp = await page.context().newCDPSession(page)
await cdp.send('Network.enable')
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 100, downloadThroughput: 500000, uploadThroughput: 200000 })
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
await page.addInitScript(() => {
  window.__m = { lcp: 0, cls: 0 }
  new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true })
  new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__m.cls += e.value))).observe({ type: 'layout-shift', buffered: true })
})
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(3000)
const t = await page.evaluate(() => ({ fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, ...window.__m }))
console.log(`slow phone: FCP ${Math.round(t.fcp)} ms, LCP ${Math.round(t.lcp)} ms, CLS ${t.cls.toFixed(3)}`)

const nojs = await browser.newPage({ javaScriptEnabled: false })
await nojs.goto(url + 'work/')
check(await nojs.locator('.pcard').count() === 4 && await nojs.locator('h1').isVisible(), 'pages are readable without JavaScript')

await browser.close(); if (server) await new Promise((r) => server.httpServer.close(r))
console.log(failed ? `${failed} check(s) failed` : 'all checks passed')
process.exit(failed ? 1 : 0)
