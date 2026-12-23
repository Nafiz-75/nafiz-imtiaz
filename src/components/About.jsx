import projects from 'virtual:projects'
import { about, learned, training } from '../data/site'
import { Tilt, Title } from './ui'

const GLYPH = {
  bars: [[2, 12, 5, 10], [9.5, 7, 5, 15], [17, 2, 5, 20]],
  cross: [[10.5, 2, 3, 9], [7.500, 5, 9, 3], [10.500, 13, 3, 9], [7.500, 16, 9, 3], [2.500, 8.500, 2.500, 7], [0.250, 10.750, 7, 2.500], [19, 8.500, 2.500, 7], [16.750, 10.750, 7, 2.500]],
}
function Tool({ t }) {
  const used = projects.find((p) => p.status === 'published' && p.tools.includes(t.name))
  const inner = (
    <>
      <span className="tool__icon" style={{ '--tint': t.tint }} aria-hidden="true">
        {[0, 1, 2, 3].map((k) => (
          <svg key={k} viewBox="0 0 24 24" style={{ '--k': 3 - k }}>{GLYPH[t.icon].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="0.8" />)}</svg>
        ))}
      </span>
      {t.name}
    </>
  )
  return <li className="tool">{used ? <a href={`projects/${used.slug}/`}>{inner}</a> : <span>{inner}</span>}</li>
}

export default function About() {
  return (
    <section className="section section--tint" id="about" aria-labelledby="about-t">
      <div className="wrap split split--about">
        <div data-rise>
          <Tilt max={10} className="portrait">
            <span className="portrait__back" />
            <span className="portrait__grid" />
            <img src="img/portrait-cut-862.webp" srcSet="img/portrait-cut-640.webp 640w, img/portrait-cut-862.webp 862w" sizes="(min-width: 768px) 420px, 90vw" alt="Portrait of Nafiz Imtiaz" width="862" height="1024" loading="lazy" decoding="async" />
            <span className="portrait__tag">Power BI · Tableau</span>
          </Tilt>
        </div>
        <div>
          <Title id="about-t">About</Title>
          <p className="about__text">{about}</p>

          <h3 className="sub">Tools I’ve learned</h3>
          <ul className="tools">{learned.map((t) => <Tool key={t.name} t={t} />)}</ul>

          <h3 className="sub">Training</h3>
          <div data-rise>
            <Tilt max={6} className="cert">
              <p className="eyebrow">{training.issuer} · {training.batch}</p>
              <h4>{training.title}</h4>
              <ul>{training.certificates.map((c) => <li key={c.id}><span>{c.name}</span><b>{c.id}</b></li>)}</ul>
            </Tilt>
          </div>

          <h3 className="sub">Education</h3>
          <p>B.Sc. in Computer Science and Engineering, Daffodil International University</p>
        </div>
      </div>
    </section>
  )
}
