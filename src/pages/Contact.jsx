import { site } from '../data/site'
import { Art, CopyButton, Status, Tilt, ext } from '../components/ui'
import { Icon } from '../components/Icon'

const ROWS = [
  ['linkedin', 'LinkedIn', site.linkedin],
  ['github', 'GitHub', site.github],
  ['tableau', 'Tableau Public', site.tableau],
  ['maven', 'Maven Analytics', site.maven],
]

export default function Contact() {
  return (
    <div className="wrap">
      <Tilt className="talk" max={1.8}>
        <div className="talk__copy">
          <Status />
          <h1>Let’s talk <span>data.</span></h1>
          <p>Interested in discussing an analyst role or a project? Send me an email.</p>
        </div>
        <div className="talk__art" data-float><Art name="envelope" alt="" w="1036" h="1124" eager /></div>
      </Tilt>
      <div className="mail">
        <div className="mail__addr"><a href={`mailto:${site.email}`}>{site.email}</a><CopyButton value={site.email} /></div>
        <a className="pill pill--dark pill--lg" href={`mailto:${site.email}`}>Email me <Icon name="out" size={22} /></a>
      </div>
      <ul className="social">
        {ROWS.map(([icon, label, href]) => (
          <li key={icon} data-rise>
            <a href={href} {...ext}><span className={`social__ic social__ic--${icon}`}><Icon name={icon} size={46} /></span>{label}<Icon name="out" size={34} className="social__go" /></a>
          </li>
        ))}
      </ul>
      <p className="where"><span>Based in Bangladesh</span><span>UTC +6</span></p>
    </div>
  )
}
