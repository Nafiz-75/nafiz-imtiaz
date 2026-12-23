// Browser checks against the production build. Usage: npm run build && npm run qa
import { preview } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'

const out = '.shots'; fs.mkdirSync(out, { recursive: true })
const server = await preview({ preview: { port: 4317 } })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
let failed = 0
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failed++ }

for (const width of [320, 390, 768, 1024, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 800 : 860 }, hasTouch: width < 768 })
  const errors = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `${out}/${width}-hero.png` })
  for (const id of ['projects', 'experience', 'about', 'contact']) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), id)
    await page.waitForTimeout(1100)
    if (width === 1440 || width === 390) await page.screenshot({ path: `${out}/${width}-${id}.png` })
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  check(over <= 0, `${width}px: no horizontal overflow (${over})`)
  check(!errors.length, `${width}px: no console errors ${errors.slice(0, 4).join(' | ')}`)

  if (width === 390) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    await page.click('.head__menu')
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${out}/390-menu.png` })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    const closed = await page.waitForSelector('.menu', { state: 'detached', timeout: 4000 }).then(() => true, () => false)
    check(closed, 'mobile menu closes with Escape')
    await page.locator('.card').first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    const before = await page.evaluate(() => [location.href, scrollY])
    await page.locator('.card').first().tap()
    await page.waitForTimeout(500)
    const after = await page.evaluate(() => [location.href, scrollY])
    check(String(before) === String(after), 'touching a preview card changes neither URL nor scroll')
  }
  if (width === 1440) {
    const info = await page.evaluate(() => ({
      cards: document.querySelectorAll('.card').length,
      interactive: document.querySelectorAll('.card a, .card button, .card [tabindex]').length,
    }))
    check(info.cards === 4 && info.interactive === 0, `four static preview cards (${JSON.stringify(info)})`)
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    for (const name of ['Cancellations', 'Reporting', 'Inventory']) {
      await page.getByRole('button', { name }).click()
      await page.waitForTimeout(1400)
      await page.locator('.hero__stage').screenshot({ path: `${out}/scene-${name}.png` })
    }
  }
  await page.close()
}

// Load timing on a slow phone: 4x CPU, ~4 Mbps, 100 ms latency.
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
await nojs.goto(url)
check(await nojs.locator('.card').count() === 4 && await nojs.locator('h1').isVisible(), 'content is readable without JavaScript')

await browser.close(); await new Promise((r) => server.httpServer.close(r))
console.log(failed ? `${failed} check(s) failed` : 'all checks passed')
process.exit(failed ? 1 : 0)
