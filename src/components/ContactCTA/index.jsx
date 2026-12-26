import { Link } from 'react-router-dom'
import ContactCard from '../ContactCard/index.jsx'
import { site } from '../../data/site.js'

export default function ContactCTA() {
  return (
    <section className="content-section" id="contact">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s start a conversation.</h2>
          <p className="section-description">
            Questions about Slotzy or Leftly, a collaboration, or an opportunity? I&apos;d like to hear from you.
          </p>
        </div>

        <div className="connect-grid">
          <ContactCard />
          <div className="connect-links">
            <Link className="card contact-link" to="/contact">
              <span className="contact-link-label">Message</span>
              <span className="contact-link-value">Send a note from this site</span>
            </Link>
            <a className="card contact-link" href={`mailto:${site.email}`}>
              <span className="contact-link-label">Email</span>
              <span className="contact-link-value">{site.email}</span>
            </a>
            <a className="card contact-link" href={site.linkedin.href}>
              <span className="contact-link-label">LinkedIn</span>
              <span className="contact-link-value">{site.linkedin.label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
