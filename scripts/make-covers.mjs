// Original isometric cover illustrations, one consistent style. No numbers, logos or fake screens.
import fs from 'node:fs'

const W = 800, H = 500, S = 36
const BLUE = ['#164BC5', '#4A78DB', '#8DADEB', '#C9D8F6', '#E9EFFB']
const AMBER = '#E59A35', INK = '#17212B'
const iso = (x, y, z) => [W / 2 + (x - z) * S * 0.866, 250 + (x + z) * S * 0.5 - y * S]
const shade = (hex, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('')
const poly = (pts, fill, extra = '') => `<path d="M${pts.map((p) => iso(...p).map((n) => n.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}"${extra}/>`
const box = ([x, z, w, d, h, c, y = 0]) =>
  poly([[x, y + h, z + d], [x + w, y + h, z + d], [x + w, y, z + d], [x, y, z + d]], shade(c, 0.9)) +
  poly([[x + w, y + h, z], [x + w, y + h, z + d], [x + w, y, z + d], [x + w, y, z]], shade(c, 0.76)) +
  poly([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], c)
const boxes = (list) => list.sort((a, b) => a[0] + a[1] - b[0] - b[1] || (a[6] || 0) - (b[6] || 0)).map(box).join('')
const floor = (nx, nz) => box([-nx / 2 - 0.4, -nz / 2 - 0.4, nx + 0.8, nz + 0.8, 0.25, '#FFFFFF', -0.25])
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1600" height="1000">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7F9FD"/><stop offset="1" stop-color="#E4ECFB"/></linearGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<ellipse cx="400" cy="345" rx="250" ry="75" fill="#164BC5" opacity=".13" filter="url(#soft)"/>
${body}
<text x="28" y="472" font-family="Inter, system-ui, sans-serif" font-size="17" fill="#475569">Concept preview</text>
</svg>
`

// 1. Aligned bars with a thin target marker
const retail = () => {
  const hs = [2.2, 3.3, 1.7, 2.8, 3.9]
  let out = floor(9, 3) + boxes(hs.map((h, i) => [-4.2 + i * 1.8, -0.5, 1, 1, h, i === 2 ? AMBER : BLUE[i % 2]]))
  out += boxes(hs.map((_, i) => [-4.4 + i * 1.8, 0.52, 1.4, 0.1, 0.09, INK, [2.7, 2.9, 2.8, 3.1, 3.4][i]]))
  return out
}
// 2. Booking calendar with grouped lead-time bands
const hotel = () => {
  const list = []
  for (let c = 0; c < 7; c++) for (let r = 0; r < 4; r++) {
    const g = c < 2 ? 0 : c < 4 ? 1 : c < 6 ? 2 : 3
    list.push([-4 + c * 1.15 + g * 0.18, -2.3 + r * 1.15, 0.95, 0.95, 0.25 + g * 0.55 + (r % 2) * 0.08, BLUE[3 - g]])
  }
  return floor(9, 5) + boxes(list)
}
// 3. Spreadsheet grid with highlighted exceptions
const mis = () => {
  const list = [], bad = new Set(['1,1', '4,2', '2,4'])
  for (let c = 0; c < 6; c++) for (let r = 0; r < 6; r++) {
    const x = bad.has(`${c},${r}`)
    list.push([-3.9 + c * 1.32, -3 + r * 1.02, 1.2, 0.9, r === 0 ? 0.55 : x ? 1.15 : 0.22, r === 0 ? BLUE[0] : x ? AMBER : c === 0 ? BLUE[2] : BLUE[4]])
  }
  return floor(8.4, 6.4) + boxes(list)
}
// 4. Stock levels with a reorder threshold
const stock = () => {
  const list = []
  const levels = [[5, 3, 6, 2, 4], [4, 6, 1, 5, 3]]
  levels.forEach((row, r) => row.forEach((n, c) => {
    for (let k = 0; k < n; k++) list.push([-4.1 + c * 1.8, -1.6 + r * 2, 1.1, 1.1, 0.46, n <= 2 ? AMBER : BLUE[r], k * 0.54])
  }))
  const t = 1.5
  return floor(9, 4.6) + boxes(list) +
    poly([[-4.6, t, -2.1], [4.6, t, -2.1], [4.6, t, 2.1], [-4.6, t, 2.1]], AMBER, ` opacity=".16" stroke="${INK}" stroke-width="2" stroke-dasharray="8 7" stroke-opacity=".6"`)
}

for (const [slug, draw] of Object.entries({ 'retail-sales': retail, 'hotel-cancellations': hotel, 'monthly-mis': mis, 'inventory-planning': stock })) {
  fs.mkdirSync(`public/projects/${slug}`, { recursive: true })
  fs.writeFileSync(`public/projects/${slug}/preview.svg`, svg(draw()))
}
console.log('covers written')
