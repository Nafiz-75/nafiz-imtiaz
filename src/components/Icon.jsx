const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const P = {
  out: <path {...line} d="M7 17 17 7M8 7h9v9" />,
  down: <path {...line} d="M12 5v14M6 13l6 6 6-6" />,
  copy: <><rect {...line} x="9" y="9" width="11" height="11" rx="2" /><path {...line} d="M5 15V6a2 2 0 0 1 2-2h8" /></>,
  check: <path {...line} d="m5 13 4 4L19 7" />,
  menu: <path {...line} d="M4 7h16M4 12h16M4 17h16" />,
  close: <path {...line} d="M6 6l12 12M18 6 6 18" />,
  mail: <><rect {...line} x="3" y="5" width="18" height="14" rx="2" /><path {...line} d="m4 7 8 6 8-6" /></>,
  linkedin: <path fill="currentColor" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 7.500V19h3V9.500H5ZM6.500 5a1.750 1.750 0 1 0 0 3.500 1.750 1.750 0 0 0 0-3.500ZM10 9.500V19h3v-5c0-1.200.6-2 1.700-2s1.3.8 1.300 2v5h3v-5.800c0-2.400-1.300-3.900-3.400-3.900-1.200 0-2.100.6-2.600 1.400V9.500h-3Z" />,
  github: <path fill="currentColor" d="M12 1.500a10.500 10.500 0 0 0-3.300 20.500c.5.100.7-.2.7-.5v-1.900c-2.900.6-3.500-1.200-3.500-1.200-.5-1.200-1.200-1.500-1.200-1.500-1-.6.1-.6.1-.6 1 .1 1.600 1.100 1.600 1.100.9 1.600 2.400 1.100 3 .9.1-.7.4-1.100.7-1.400-2.300-.3-4.800-1.200-4.800-5.200 0-1.100.4-2.100 1.100-2.800-.1-.3-.5-1.300.1-2.800 0 0 .9-.3 2.900 1.100a10 10 0 0 1 5.200 0c2-1.400 2.900-1.100 2.900-1.100.6 1.500.2 2.500.1 2.800.7.7 1.100 1.700 1.100 2.800 0 4-2.500 4.900-4.800 5.200.4.3.7 1 .7 2v2.600c0 .3.2.6.7.5A10.500 10.500 0 0 0 12 1.500Z" />,
  maven: <><rect width="24" height="24" rx="6" fill="#16a3a1" /><path fill="none" stroke="#fff" strokeWidth="2.400" strokeLinejoin="round" strokeLinecap="round" d="M5.500 17V7.500l6.5 6.500 6.5-6.500V17" /></>,
  tableau: <g strokeWidth="2" fill="none"><path stroke="#e8762d" d="M12 8v8M8 12h8" /><path stroke="#59879b" d="M12 1v5M9.500 3.500h5" /><path stroke="#1f447e" d="M12 18v5M9.500 20.500h5" /><path stroke="#5c6692" d="M20.500 9.500v5M18 12h5" /><path stroke="#f28e2c" d="M3.500 9.500v5M1 12h5" /><path stroke="#c72037" d="M6 4v5M3.500 6.500h5M18 15v5M15.500 17.500h5" /><path stroke="#5b879b" d="M18 4v5M15.500 6.500h5M6 15v5M3.500 17.500h5" /></g>,
  sql: <g {...line} stroke="#0f6cd6"><ellipse cx="12" cy="5" rx="7.500" ry="3" /><path d="M4.500 5v14c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V5M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" /></g>,
  excel: <><rect x="6" y="2.500" width="16" height="19" rx="2" fill="#21a366" /><path fill="none" stroke="#fff" opacity=".5" d="M6 9h16M6 15h16M14 2.500v19" /><rect x="2" y="6.500" width="11" height="11" rx="1.500" fill="#107c41" /><path fill="none" stroke="#fff" strokeWidth="1.800" d="m5 9 5 6M10 9l-5 6" /></>,
  python: <><path fill="#3776ab" d="M11.800 2c-5 0-4.700 2.200-4.700 2.200v2.300h4.800v.7H5.200S2 6.800 2 11.900s2.800 4.900 2.800 4.900h1.700v-2.400s-.1-2.800 2.800-2.800H14s2.700 0 2.700-2.600V4.600S17.100 2 11.800 2ZM9.200 3.500a.9.9 0 1 1 0 1.800.9.9 0 0 1 0-1.800Z" /><path fill="#ffd343" d="M12.200 22c5 0 4.700-2.200 4.700-2.200v-2.300h-4.800v-.7h6.700s3.200.4 3.200-4.7-2.800-4.900-2.800-4.900h-1.700v2.400s.1 2.800-2.800 2.800H10s-2.700 0-2.700 2.600v4.400S6.900 22 12.2 22Zm2.600-1.500a.9.9 0 1 1 0-1.800.9.9 0 0 1 0 1.800Z" /></>,
  figma: <><path fill="#f24e1e" d="M8.500 2H12v6.700H8.500a3.350 3.350 0 0 1 0-6.700Z" /><path fill="#ff7262" d="M12 2h3.500a3.350 3.350 0 0 1 0 6.700H12V2Z" /><path fill="#a259ff" d="M8.500 8.700H12v6.600H8.500a3.300 3.300 0 0 1 0-6.600Z" /><circle fill="#1abcfe" cx="15.400" cy="12" r="3.350" /><path fill="#0acf83" d="M8.500 15.300H12v3.400a3.400 3.400 0 1 1-3.500-3.400Z" /></>,
}
export function Icon({ name, size = 18, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{P[name]}</svg>
}
