import SectionTitle from '../components/SectionTitle/index.jsx'
import ResumeCTA from '../components/ResumeCTA/index.jsx'
import Reveal from '../components/Reveal/index.jsx'
import useDocumentMeta from '../hooks/useDocumentMeta.js'
import { career, competencies, education } from '../data/career.js'

function Experience() {
  useDocumentMeta(
    'Experience | Donavan McGee',
    'Professional experience in recruiting, HR operations, training and operations supervision, plus independent software product development.',
  )

  return (
    <section className="page-hero page-hero-experience">
      <div className="site-container">
        <div className="projects-intro">
          <SectionTitle
            eyebrow="Experience"
            title="Recruiting, operations and leadership."
            description="Hiring at scale, training, and supervision across large operations, now paired with independent software development."
          />
        </div>

        <ol className="timeline" aria-label="Work history">
          {career.map((item, i) => (
            <Reveal as="li" key={`${item.org}-${item.role}`} className="timeline-item" delay={i * 40}>
              <p className="timeline-dates">{item.dates}</p>
              <h3>{item.role}</h3>
              <p className="timeline-org">{item.org}</p>
              <ul className="timeline-bullets">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal className="card card-feature exp-independent">
          <p className="card-label">Independent technical experience · Ongoing</p>
          <h3>Software product development</h3>
          <p>
            Building Slotzy and Leftly with HTML/CSS, JavaScript/TypeScript, React, Node.js and Supabase/SQL, using
            VS Code, Git/GitHub and AI-assisted development tools. I test workflows, troubleshoot issues and manage
            code changes through pull requests and preview deployments.
          </p>
        </Reveal>

        <SectionTitle eyebrow="Skills" title="Core competencies." description="From my résumé." />
        <div className="section-grid section-grid-three">
          {competencies.map(([title, items], i) => (
            <Reveal key={title} className="card card-feature" delay={i * 60}>
              <h3>{title}</h3>
              <ul className="spotlight-list">
                {items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <SectionTitle eyebrow="Education" title="Education." description="" />
        <div className="section-grid section-grid-two">
          {education.map(([degree, school, year, note]) => (
            <article key={degree} className="card card-feature">
              <p className="card-label">{year}</p>
              <h3>{degree}</h3>
              <p>{school}</p>
              {note ? <p>{note}</p> : null}
            </article>
          ))}
        </div>

        <ResumeCTA
          heading="Want the full résumé?"
          description="Download my résumé for the complete work history, systems experience and education."
          resumeHref="/Donavan_McGee_Resume.pdf"
        />
      </div>
    </section>
  )
}

export default Experience
