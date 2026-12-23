// Renders the CV PDF and favicons from the facts in this file. Run after editing: node scripts/make-assets.mjs
import fs from 'node:fs'
import { chromium } from 'playwright'
import { site, publications, credentials } from '../src/data/site.js'

const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`
const job = (title, when, items) => `<div class="j"><p><b>${title}</b><span>${when}</span></p>${li(items)}</div>`
const cv = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}body{font:9.6pt/1.45 'Segoe UI',Arial,sans-serif;color:#14161c}
h1{font-size:23pt;letter-spacing:-.02em}h2{font-size:9pt;letter-spacing:.12em;text-transform:uppercase;color:#0018d0;border-bottom:1px solid #c9ced9;padding-bottom:2px;margin:11px 0 6px}
.role{font-size:12.5pt;font-weight:600;color:#0018d0}a{color:inherit;text-decoration:none}ul{padding-left:15px}
.j p{display:flex;justify-content:space-between;gap:12px}.j span{color:#545b6b;white-space:nowrap}.j{margin-bottom:5px}
</style>
<h1>Md. Nafiz Imtiaz</h1><p class="role">Data Analytics &amp; Business Intelligence</p>
<p>Gazipur, Bangladesh · <a href="mailto:${site.email}">${site.email}</a> · <a href="${site.linkedin}">LinkedIn</a> · <a href="${site.github}">GitHub</a> · <a href="${site.tableau}">Tableau Public</a> · <a href="https://nafiz-75.github.io/nafiz-imtiaz/">Portfolio</a></p>
<h2>Summary</h2><p>Computer Science and Engineering graduate with UI/UX experience in travel technology. I use Power BI and Tableau to explore sales trends and customer behavior, and I am looking for an analyst role.</p>
<h2>Skills</h2>${li(['<b>BI and visualisation:</b> Power BI (dashboards, data modeling), Tableau', '<b>Data:</b> SQL (queries, data extraction, reporting), Excel (pivot tables, lookups, data cleaning)', '<b>Programming:</b> Python (Pandas, NumPy)', '<b>Design:</b> Figma, user flows, interactive prototypes'])}
<h2>Experience</h2>
${job('UI/UX Designer, ObakNil Travel Tech', 'April 2026 – Present', ['Designed hotel booking journeys and operational dashboards for hotel teams.', 'Worked with developers to turn business requirements into user flows and interactive prototypes.'])}
${job('IT Support &amp; Systems Assistance (part-time), Daffodil International University', '3 months, 2023', ['Supported users with connectivity, software and login issues; logged incidents and documented solutions.'])}
<h2>Education</h2>${job('B.Sc. in Computer Science and Engineering, Daffodil International University', 'Graduated December 2025', ['Focus: data analysis, machine learning, web technologies.'])}
<h2>Training</h2>${li(['Data Analytics Job Ready Program, Batch 6, Ostad · Certificate of Completion (C32519) · Certificate of Assessment (A32518)'])}
<h2>Academic projects</h2>${li(['Image compression using graph signal processing (thesis), Python.', 'Facial emotion recognition with a convolutional neural network, Python and TensorFlow.'])}
<h2>Publications</h2>${li(publications.map((p) => `${p.title}. <i>${p.venue}</i>.`))}
<h2>Certifications</h2>${li(credentials.map((c) => `${c.title} (${c.by})`))}
<h2>Languages</h2><p>Bangla (native), English (fluent), Hindi (conversational)</p>`

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(cv)
await page.pdf({ path: `public/${site.cv}`, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '12mm', left: '16mm', right: '16mm' } })
const pdfPages = (fs.readFileSync(`public/${site.cv}`, 'latin1').match(/\/Type\s*\/Page\b/g) || []).length

for (const [file, size] of [['favicon-32.png', 32], ['favicon-192.png', 192], ['apple-touch-icon.png', 180]]) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(`<body style="margin:0"><svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0b0f"/><text x="30" y="44" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="36" letter-spacing="-3" fill="#fff">ni<tspan fill="#4d66ff">.</tspan></text></svg></body>`)
  await page.screenshot({ path: `public/${file}`, omitBackground: true })
}
const png = fs.readFileSync('public/favicon-32.png')
const head = Buffer.from([0, 0, 1, 0, 1, 0, 32, 32, 0, 0, 1, 0, 32, 0, 0, 0, 0, 0, 22, 0, 0, 0])
head.writeUInt32LE(png.length, 14)
fs.writeFileSync('public/favicon.ico', Buffer.concat([head, png]))
await browser.close()
console.log(`CV: ${pdfPages} page(s); favicons written`)
