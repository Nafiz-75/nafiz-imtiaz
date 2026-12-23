// Static, script-free page for a published case study.
export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export function casePage(p, { head = '', siteUrl = '' } = {}) {
  const url = siteUrl ? `${siteUrl}/projects/${p.slug}/` : ''
  const up = '../../'
  const res = [
    p.repository && `<a class="btn btn--ghost" href="${esc(p.repository)}">Code on GitHub</a>`,
    p.dashboard && `<a class="btn btn--ghost" href="${esc(p.dashboard)}">${esc(p.dashboardLabel)}</a>`,
    p.reportPdf && `<a class="btn btn--ghost" href="${up}${esc(p.reportPdf.slice(1))}">Report (PDF)</a>`,
  ].filter(Boolean).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)} | Nafiz Imtiaz</title>
<meta name="description" content="${esc(p.finding)}">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.finding)}"><meta property="og:type" content="article">
${url ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${siteUrl}${esc(p.cover)}">` : ''}
<link rel="icon" href="${up}favicon.ico">
${head}
</head>
<body>
<header class="case-head wrap"><a class="wordmark" href="${up}">Nafiz Imtiaz</a><a href="${up}#projects">Back to projects</a></header>
<main class="case wrap">
<p class="eyebrow">${p.tools.map(esc).join(' · ')}</p>
<h1>${esc(p.title)}</h1>
<p class="case__q">${esc(p.question)}</p>
<p class="case__finding"><strong>Finding.</strong> ${esc(p.finding)}</p>
<img class="case__cover" src="${up}${esc(p.cover.slice(1))}" alt="${esc(p.coverAlt)}" width="1600" height="1000">
<article class="prose">${p.html}</article>
<h2>Resources</h2>
<div class="row">${res}</div>
<p><a href="${up}#projects">Back to projects</a></p>
</main>
</body>
</html>`
}
