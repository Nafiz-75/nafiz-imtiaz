import { experience, site } from '../data/site'
import { Tilt, Title } from './ui'
import { Icon } from './Icon'

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-t">
      <div className="wrap split">
        <div>
          <Title id="experience-t">Experience</Title>
          <div data-rise>
            <Tilt max={4} className="role">
              <p className="eyebrow">{experience.dates}</p>
              <h3>{experience.role}, {experience.org}</h3>
              <p>{experience.text}</p>
              <a className="textlink" href={site.designPortfolio}>Previous design work <Icon name="out" /></a>
            </Tilt>
          </div>
        </div>
        {/* Scroll-drawn timeline, after ibrandify "Scroll animated timeline" (21st.dev #35029). */}
        <ol className="timeline">
          <span className="timeline__line" data-draw aria-hidden="true" />
          {experience.path.map((s, i) => (
            <li key={s.title} data-rise>
              <span className="cube" aria-hidden="true">{Array.from({ length: 6 }, (_, f) => <i key={f}>{f === 0 ? i + 1 : ''}</i>)}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
