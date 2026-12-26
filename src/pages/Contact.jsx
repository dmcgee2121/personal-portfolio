import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle/index.jsx'
import ResumeCTA from '../components/ResumeCTA/index.jsx'
import ContactCard from '../components/ContactCard/index.jsx'
import { site } from '../data/site.js'
import useDocumentMeta from '../hooks/useDocumentMeta.js'

const EMAIL = site.email

const contactDetails = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: 'LinkedIn',
    value: site.linkedin.label,
    href: site.linkedin.href,
  },
  { label: 'Best for', value: 'Questions about Slotzy or Leftly, collaborations, and conversations about recruiting, HR operations and product work' },
]

function encode(formData) {
  return new URLSearchParams(formData).toString()
}

function Contact() {
  useDocumentMeta(
    'Contact | Donavan McGee',
    'Get in touch with Donavan McGee about Slotzy, Leftly, collaborations or opportunities.',
  )
  const [status, setStatus] = useState('idle')
  const [searchParams] = useSearchParams()
  const projectName = useMemo(() => searchParams.get('project') || '', [searchParams])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(new FormData(form)),
      })
      if (!response.ok) throw new Error(`Form post failed: ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="page-hero page-hero-contact">
      <div className="site-container contact-layout">
        <header className="contact-intro">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s talk."
            description="Whether it’s about Slotzy, Leftly, a collaboration or an opportunity, I’d like to hear from you."
          />
        </header>

        <section aria-label="Digital business card">
          <ContactCard />
        </section>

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
              <h3>Send a note.</h3>
              <p>I read every message and reply from my own email, usually within a few days.</p>
              {projectName ? (
                <p className="contact-project-reference">
                  Your note will reference <strong>{projectName}</strong>.
                </p>
              ) : null}
            </div>

            <form
              className="contact-form"
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="project" value={projectName} />
              <p className="visually-hidden" aria-hidden="true">
                <label>
                  Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <label className="contact-field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" autoComplete="name" required maxLength={120} />
              </label>

              <label className="contact-field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required maxLength={200} />
              </label>

              <label className="contact-field contact-field-message">
                <span>Message</span>
                <textarea name="message" rows="6" placeholder="What would you like to talk about?" required maxLength={4000} />
              </label>

              <button type="submit" className="button button-primary contact-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>

              <div role="status" aria-live="polite">
                {status === 'sent' ? (
                  <p className="contact-message contact-message-success">Thanks. Your message was sent and I’ll reply by email.</p>
                ) : null}
                {status === 'error' ? (
                  <p className="contact-message contact-message-error">
                    Sorry, that didn’t send. Please email me directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </p>
                ) : null}
              </div>
            </form>
          </article>
        </section>

        <ResumeCTA
          description="Prefer to read first? Download my résumé for the full work history."
          resumeHref="/Donavan_McGee_Resume.pdf"
        />
      </div>
    </section>
  )
}

export default Contact
