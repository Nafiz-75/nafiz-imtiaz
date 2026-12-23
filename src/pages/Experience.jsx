import { site } from '../data/site'
import { Art, Tilt, ext } from '../components/ui'
import { Icon } from '../components/Icon'

const STEPS = [
  { art: 'i-search', label: 'Hotel search' },
  { art: 'i-bed', label: 'Room selection' },
  { art: 'i-calendar', label: 'Booking summary' },
]

export default function Experience() {
  return (
    <div className="wrap">
      <section className="intro intro--exp">
        <p className="exp__num">Experience / 01</p>
        <h1 className="h1">ObakNil Travel Tech<span>.</span></h1>
        <p className="exp__meta">UI/UX Designer <i>/</i> Travel technology <i>/</i> April 2026 – Present</p>
      </section>
      <Tilt className="exp__hero" max={2.5}>
        <Art name="exp-hero" alt="Illustration of a hotel dashboard on a laptop beside a booking screen on a phone" w="2112" h="982" eager />
      </Tilt>
      <section className="role" aria-labelledby="role-t">
        <h2 className="h2" id="role-t">My role</h2>
        <div>
          <p>I designed hotel booking journeys and operational dashboards for hotel teams.</p>
          <a className="bluelink" href={site.designPortfolio} {...ext}>Previous design work <Icon name="out" /></a>
        </div>
      </section>
      <section className="block" aria-labelledby="steps-t">
        <h2 className="h2 h2--xl" id="steps-t">From search to <span>stay.</span></h2>
        <ol className="steps">
          {STEPS.map((s) => <li key={s.art} data-rise><span className="steps__art"><Art name={s.art} /></span><h3>{s.label}</h3></li>)}
        </ol>
      </section>
      <section className="ask" aria-labelledby="ask-t" data-rise>
        <h2 className="h2" id="ask-t">Questions<br />for analysis</h2>
        <ul>
          <li>Where do guests leave the booking flow?</li>
          <li>How do cancellations vary by booking channel?</li>
        </ul>
      </section>
    </div>
  )
}
