export default function ContactCTA({ email, links }) {
  return (
    <section className="content-section" id="contact">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s start a conversation.</h2>
          <p className="section-description">
            If you&apos;re hiring, reach out to discuss entry-level Front-End
            Developer, Junior Developer, QA Tester, and technology-adjacent
            opportunities.
          </p>
        </div>

        <div className="section-grid contact-grid">
          <article className="card contact-card">
            <p className="card-label">Reach out</p>
            <h3>Interested in working together?</h3>
            <p>
              Send a quick note with your role details or project goals and I will
              follow up promptly.
            </p>
            <a className="button button-primary" href={`mailto:${email}`}>
              {email}
            </a>
          </article>

          <div className="contact-links">
            {links.map((link) => (
              <a key={link.label} className="card contact-link" href={link.href}>
                <span className="contact-link-label">{link.label}</span>
                <span className="contact-link-value">{link.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
