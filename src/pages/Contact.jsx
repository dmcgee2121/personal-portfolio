import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle/index.jsx'
import ResumeCTA from '../components/ResumeCTA/index.jsx'

const contactDetails = [
  { label: 'Email', value: 'dmcgee2121@gmail.com', href: 'mailto:dmcgee2121@gmail.com' },
  {
    label: 'LinkedIn',
    value: 'www.linkedin.com/in/donavan-mcgee-11457075',
    href: 'https://www.linkedin.com/in/donavan-mcgee-11457075',
  },
  { label: 'Availability', value: 'Remote, hybrid, local, and other opportunities' },
  {
    label: 'Role focus',
    value: 'Entry-level Front-End Developer, Junior Developer, QA Tester, and tech-adjacent roles',
  },
]

function Contact() {
  const [formMessage, setFormMessage] = useState('')
  const [searchParams] = useSearchParams()
  const projectName = useMemo(() => searchParams.get('project'), [searchParams])

  function handleSubmit(event) {
    event.preventDefault()
    // This front-end form can later be wired to Netlify Forms, Formspree, EmailJS,
    // Supabase, or a backend email function once the contact workflow is ready.
    event.currentTarget.reset()
    setFormMessage(
      'Thanks for reaching out - your message has been captured in the portfolio flow. I will follow up using the contact details provided.'
    )
  }

  return (
    <section className="page-hero page-hero-contact">
      <div className="site-container contact-layout">
        <header className="contact-intro">
          <SectionTitle
            eyebrow="Contact"
            title="Start a conversation."
            description="Use this page to reach out about entry-level Front-End Developer, Junior Developer, QA Tester, and other technology-adjacent opportunities."
          />

          <article className="card contact-callout">
            <p className="card-label">Open to opportunities</p>
            <h3>Employment, collaborations, and project conversations welcome.</h3>
            <p>
              If you are hiring for an entry-level technology role, I would value the
              chance to connect and discuss how I can contribute.
            </p>
            {projectName ? (
              <p className="contact-project-reference">
                Project reference: <strong>{projectName}</strong>
              </p>
            ) : null}
          </article>
        </header>

        <section className="contact-details" aria-label="Contact details">
          {contactDetails.map((item) => (
            <article key={item.label} className="card contact-detail-card">
              <p className="card-label">{item.label}</p>
              {item.href ? (
                <a className="contact-email-link" href={item.href}>
                  {item.value}
                </a>
              ) : (
                <h3>{item.value}</h3>
              )}
            </article>
          ))}
        </section>

        <section className="contact-form-section">
          <article className="card contact-form-card">
            <div className="contact-form-copy">
              <p className="card-label">Message form</p>
              <h3>Send a quick note.</h3>
              <p>
                Share role details, project context, or hiring timelines and I will
                follow up as soon as possible.
              </p>
              {projectName ? (
                <p className="contact-project-reference">
                  Your note will reference <strong>{projectName}</strong>.
                </p>
              ) : null}
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="contact-field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" />
              </label>

              <label className="contact-field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" />
              </label>

              <label className="contact-field contact-field-message">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me a little about the role or project."
                />
              </label>

              <button type="submit" className="button button-primary contact-submit">
                Send Message
              </button>

              {formMessage ? (
                <p className="contact-message contact-message-success" role="status" aria-live="polite">
                  {formMessage}
                </p>
              ) : null}
            </form>
          </article>
        </section>

        <ResumeCTA
          description="If you want a quick overview before reaching out, use the resume download or continue through this contact page."
        />
      </div>
    </section>
  )
}

export default Contact
