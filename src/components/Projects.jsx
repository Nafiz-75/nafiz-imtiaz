import projects from 'virtual:projects'
import { Tilt, Title } from './ui'
import { Icon } from './Icon'

const STATUS = { planned: 'Coming soon', 'in-progress': 'In progress' }

function Card({ p }) {
  const live = p.status === 'published'
  const body = (
    <article className={`card ${live ? 'card--live' : ''}`}>
      <div className="card__cover">
        <img src={p.cover.slice(1)} alt={p.coverAlt} width="1600" height="1000" loading="lazy" decoding="async" />
        {!live && <span className="badge">{STATUS[p.status]}</span>}
      </div>
      <div className="card__body">
        <h3>{live ? <a className="card__link" href={`projects/${p.slug}/`}>{p.title}</a> : p.title}</h3>
        <p className="card__q">{p.question}</p>
        {live && <p className="card__finding">{p.finding}</p>}
        <p className="card__label">{live ? 'Tools used' : 'Planned tools'}</p>
        <ul className="tags">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        {live && <p className="card__more" aria-hidden="true">Read case study <Icon name="arrow" /></p>}
      </div>
    </article>
  )
  // Previews are deliberately inert: no tilt, hover lift, focus stop or click target.
  return <div data-rise>{live ? <Tilt max={5}>{body}</Tilt> : body}</div>
}

export default function Projects() {
  const anyLive = projects.some((p) => p.status === 'published')
  return (
    <section className="section section--tint" id="projects" aria-labelledby="projects-t">
      <div className="wrap">
        <Title id="projects-t">Projects</Title>
        {!anyLive && <p className="lead">Here’s what I’m working toward. Case studies will appear here as I finish them.</p>}
        <div className="grid">{projects.map((p) => <Card key={p.slug} p={p} />)}</div>
      </div>
    </section>
  )
}
