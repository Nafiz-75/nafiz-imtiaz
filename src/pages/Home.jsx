import { site, toolkit, certificates } from '../data/site'
import { useSite } from '../lib/ctx'
import { Art, Platforms, ProjectCard, Status, Tilt, ext, projects } from '../components/ui'
import { Icon } from '../components/Icon'

export default function Home() {
  const { asset, to } = useSite()
  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero__light" aria-hidden="true"><i /><i /></div>
        <div className="hero__copy">
          <Status />
          <h1><span className="line"><span>Nafiz</span></span> <span className="line"><span>Imtiaz</span></span></h1>
          <p className="hero__role">Data Analytics &amp;<br /> Business Intelligence</p>
          <p className="hero__text">I use Power BI and Tableau to explore sales trends and customer behavior.</p>
          <div className="actions">
            <a className="pill pill--dark" href="#work">Explore work <Icon name="down" /></a>
            <a className="textbtn" href={asset(site.cv)} download>Download CV <Icon name="out" /></a>
          </div>
        </div>
        <div className="hero__photo" data-parallax="24">
          <img src={asset('img/me-862.webp')} srcSet={`${asset('img/me-640.webp')} 640w, ${asset('img/me-862.webp')} 862w`} sizes="(min-width: 760px) 500px, 92vw" alt="Nafiz Imtiaz" width="862" height="1024" fetchPriority="high" />
        </div>
      </section>

      <ul className="strip">
        {toolkit.main.map((t) => (
          <li key={t.name} data-rise>
            <Art name={t.art} />
            <div><h2>{t.name}</h2><p>{t.name === 'Power BI' ? 'Reporting & dashboards' : t.text}</p></div>
          </li>
        ))}
      </ul>
      <ul className="strip-more" aria-label="Other tools">
        {toolkit.more.map((t) => <li key={t.name}><Icon name={t.icon} size={26} /> {t.name}</li>)}
      </ul>

      <section className="block block--open" id="work" aria-labelledby="work-t">
        <div className="bar"><h2 className="h2 h2--xl" id="work-t">Selected work</h2><p><b>01</b> / Professional experience</p></div>
        <div data-rise>
          <Tilt className="feature" max={2.5}>
            <figure className="feature__art"><Art name="home-mockup" alt="Illustration of a hotel booking app and operations dashboard" w="1104" h="626" /><figcaption>Illustrative mockup</figcaption></figure>
            <div className="feature__body">
              <h3>ObakNil<br />Travel Tech</h3>
              <p className="feature__role">UI/UX Designer</p>
              <p>I designed hotel booking journeys and operational dashboards for hotel teams.</p>
              <a className="bluelink" href={to('experience')}>View experience <Icon name="out" /></a>
              <a className="bluelink" href={site.designPortfolio} {...ext}>Previous design work <Icon name="out" /></a>
            </div>
          </Tilt>
        </div>
      </section>

      <section className="block block--open" aria-labelledby="projects-t">
        <div className="bar"><h2 className="h2 h2--xl" id="projects-t">Analytics projects</h2><p><em>In development</em></p><a className="bluelink bar__more" href={to('work')}>See all questions <Icon name="out" /></a></div>
        <div className="pgrid pgrid--compact">{projects.map((p) => <ProjectCard key={p.slug} p={p} compact />)}</div>
      </section>

      <section className="edu" aria-label="Education and training">
        <div><h2>Education</h2><p><b>B.Sc. in Computer Science and Engineering</b><br />Daffodil International University</p></div>
        <div>
          <h2>Training</h2><p><b>Ostad · Data Analytics Job Ready Program</b></p>
          <p className="links">{certificates.map((c) => <a key={c.href} className="underlink" href={asset(c.href)} {...ext}>{c.label} <Icon name="out" size={14} /></a>)}</p>
        </div>
      </section>

      <Platforms />
    </div>
  )
}
