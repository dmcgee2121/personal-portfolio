import SectionTitle from '../components/SectionTitle/index.jsx'
import ResumeCTA from '../components/ResumeCTA/index.jsx'
import { experience } from '../data/experience.js'

const certifications = [
  'Placeholder certification name',
  'Placeholder course or credential',
]

const education = [
  {
    title: 'Placeholder Degree',
    institution: 'Placeholder University',
    detail: 'Placeholder field of study and graduation year.',
  },
]

const careerHighlights = [
  'Placeholder accomplishment one that shows scope or impact.',
  'Placeholder accomplishment two that highlights collaboration or ownership.',
  'Placeholder accomplishment three that supports the employer-facing story.',
]

function Experience() {
  return (
    <section className="page-hero page-hero-experience">
      <div className="site-container">
        <div className="projects-intro">
          <SectionTitle
            eyebrow="Experience"
            title="Professional experience and career context."
            description="A scan-friendly overview of recruiting and HR operations experience that supports my transition into entry-level technology roles."
          />

          <article className="card page-card projects-summary">
            <p className="card-label">Overview</p>
            <h3>Keep the story employer-friendly and easy to skim.</h3>
            <p>
              Use this area to show the progression of your work, then support it
              with certifications, education, and career highlights below.
            </p>
          </article>
        </div>

        <div className="experience-timeline" aria-label="Professional experience">
          {experience.map((item) => (
            <article key={`${item.company}-${item.jobTitle}`} className="card experience-timeline-card">
              <div className="experience-marker" aria-hidden="true">
                <span />
              </div>

              <div className="experience-content">
                <div className="experience-heading">
                  <div>
                    <p className="experience-role">{item.jobTitle}</p>
                    <h3>{item.company}</h3>
                  </div>
                  <div className="experience-meta">
                    {item.location ? <p>{item.location}</p> : null}
                    <p>{item.dateRange}</p>
                  </div>
                </div>

                <p className="experience-summary">{item.summary}</p>

                <div className="experience-columns">
                  <div>
                    <p className="card-label">Key achievements</p>
                    <ul className="experience-list">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="card-label">Tools used</p>
                    <ul className="tag-list">
                      {item.tools.map((tool) => (
                        <li key={tool} className="tag">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-support-grid">
          <article className="card page-card">
            <p className="card-label">Certifications</p>
            <h3>Placeholder credentials</h3>
            <ul className="experience-list">
              {certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="card page-card">
            <p className="card-label">Education</p>
            <h3>Placeholder academic background</h3>
            {education.map((item) => (
              <div key={item.title} className="experience-education-item">
                <strong>{item.title}</strong>
                <p>{item.institution}</p>
                <p>{item.detail}</p>
              </div>
            ))}
          </article>

          <article className="card page-card">
            <p className="card-label">Career Highlights</p>
            <h3>Selected points worth calling out</h3>
            <ul className="experience-list">
              {careerHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <ResumeCTA
          description="Use the resume download if you want a fuller overview before scheduling a conversation."
        />
      </div>
    </section>
  )
}

export default Experience
