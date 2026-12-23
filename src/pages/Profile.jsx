import { certificates, credentials, publications, site } from '../data/site'
import { useSite } from '../lib/ctx'
import { Art, Platforms, Status, ToolCards, ext } from '../components/ui'
import { Icon } from '../components/Icon'

export default function Profile() {
  const { asset, to } = useSite()
  return (
    <div className="wrap">
      <section className="me">
        <div className="me__photo">
          <div className="hero__light" aria-hidden="true"><i /><i /></div>
          <img src={asset('img/about-cut-1085.webp')} srcSet={`${asset('img/about-cut-640.webp')} 640w, ${asset('img/about-cut-1085.webp')} 1085w`} sizes="(min-width: 760px) 460px, 92vw" alt="Nafiz Imtiaz" width="1085" height="1450" fetchPriority="high" />
        </div>
        <div className="me__copy">
          <Status />
          <h1>Nafiz Imtiaz</h1>
          <p className="hero__role">Data Analytics &amp;<br /> Business Intelligence</p>
          <p className="hero__text">I’m a CSE graduate based in Bangladesh. I use Power BI and Tableau to explore sales trends and customer behavior.</p>
          <a className="pill pill--dark" href={asset(site.cv)} download>Download CV</a>
        </div>
      </section>

      <section className="block" aria-labelledby="kit-t">
        <h2 className="h2" id="kit-t">My toolkit</h2>
        <ToolCards />
      </section>

      <section className="block" aria-labelledby="edu-t">
        <h2 className="h2" id="edu-t">Education &amp; training</h2>
        <ul className="rows">
          <li data-rise>
            <span className="rows__art"><Art name="i-cap" /></span>
            <div><h3>B.Sc. in Computer Science and Engineering</h3><p>Daffodil International University · Graduated December 2025</p></div>
          </li>
          <li data-rise>
            <span className="rows__art"><Art name="i-layers" /></span>
            <div>
              <h3>Data Analytics Job Ready Program</h3><p>Ostad · Batch 6</p>
              <p className="links">{certificates.map((c) => <a key={c.href} className="underlink" href={asset(c.href)} {...ext}>{c.label} <Icon name="out" size={14} /></a>)}</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="block" aria-labelledby="xp-t">
        <h2 className="h2" id="xp-t">Experience</h2>
        <ul className="rows">
          <li data-rise>
            <span className="rows__art"><Art name="i-briefcase" /></span>
            <div><h3><a href={to('experience')}>UI/UX Designer · ObakNil Travel Tech <Icon name="out" size={18} /></a></h3><p>April 2026 – Present</p></div>
          </li>
          <li data-rise>
            <span className="rows__art"><Art name="i-briefcase" /></span>
            <div><h3>IT Support &amp; Systems Assistance · Daffodil International University</h3><p>Part-time, 3 months, 2023</p></div>
          </li>
        </ul>
      </section>

      <section className="block two" aria-label="Publications and certifications">
        <div>
          <h2 className="h2">Publications</h2>
          <ul className="list">{publications.map((p) => <li key={p.title}><b>{p.title}</b><span>{p.venue}</span></li>)}</ul>
        </div>
        <div>
          <h2 className="h2">Certifications</h2>
          <ul className="list">{credentials.map((c) => <li key={c.title}><b>{c.title}</b><span>{c.by}</span></li>)}</ul>
        </div>
      </section>

      <Platforms />
    </div>
  )
}
