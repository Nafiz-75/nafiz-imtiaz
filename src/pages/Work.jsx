import { useSite } from '../lib/ctx'
import { Platforms, ProjectCard, Status, projects } from '../components/ui'
import { Icon } from '../components/Icon'

export default function Work() {
  const { to } = useSite()
  return (
    <div className="wrap">
      <section className="intro">
        <Status>Active Work</Status>
        <h1 className="h1">Analytics projects<span>.</span></h1>
        <p>Four business questions I’m exploring with data.</p>
      </section>
      <section className="block" aria-labelledby="previews-t">
        <h2 className="kicker" id="previews-t">Project previews</h2>
        <div className="pgrid">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>
      <div className="cross">
        <p>Professional experience</p>
        <a href={to('experience')}>ObakNil Travel Tech <Icon name="out" size={22} /></a>
      </div>
      <Platforms />
    </div>
  )
}
