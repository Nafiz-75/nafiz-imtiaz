import { site } from '../data/site'
import { CopyConfirm, Dock, Tilt, Title } from './ui'
import { Icon } from './Icon'

export default function Contact() {
  const links = [
    { label: 'Email', icon: 'mail', href: `mailto:${site.email}` },
    { label: 'LinkedIn', icon: 'linkedin', href: site.linkedin },
    { label: 'GitHub', icon: 'github', href: site.github },
  ]
  return (
    <section className="section" id="contact" aria-labelledby="contact-t">
      <div className="wrap" data-rise>
        <Tilt max={3} className="contact">
          <span className="orb orb--a" data-depth="50" aria-hidden="true" />
          <span className="orb orb--b" data-depth="-40" aria-hidden="true" />
          <Title id="contact-t">Contact</Title>
          <p className="lead">Hiring for a data, BI, MIS, operations or product analytics role? Email is the best way to reach me.</p>
          <a className="contact__mail" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="row row--center">
            <a className="btn btn--primary" href={`mailto:${site.email}`}>Email me <Icon name="arrow" /></a>
            <CopyConfirm value={site.email} />
          </div>
          <Dock items={links} />
        </Tilt>
      </div>
    </section>
  )
}
