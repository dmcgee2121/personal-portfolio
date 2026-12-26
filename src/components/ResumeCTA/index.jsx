import { Link } from 'react-router-dom'

export default function ResumeCTA({
  heading = 'Want the full resume?',
  description = 'A quick resume download is available if you want a fuller overview of my recruiting background and front-end work.',
  resumeHref = '/Donavan_McGee_Resume.pdf',
  contactHref = '/contact',
}) {
  return (
    <section className="content-section">
      <div className="site-container">
        <article className="card resume-cta">
          <div className="resume-cta-copy">
            <p className="card-label">Resume</p>
            <h3>{heading}</h3>
            <p>{description}</p>
          </div>

          <div className="resume-cta-actions">
            <a className="button button-primary" href={resumeHref}>
              Download Resume
            </a>
            <Link className="button button-secondary" to={contactHref}>
              Contact Me
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
