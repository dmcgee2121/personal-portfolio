import { Link, Navigate, useParams } from 'react-router-dom'
import { getProjectBySlug } from '../data/projects.js'
import {
  getProjectCaseStudy,
  projectCaseStudyOrder,
} from '../data/projectCaseStudies.js'

function ScreenshotCard({ shot, projectTitle }) {
  const hasImage = Boolean(shot.image) && shot.image.startsWith('/images/')

  return (
    <article className="card project-screenshot-card">
      {hasImage ? (
        <a
          className="project-screenshot-link"
          href={shot.image}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${shot.title} screenshot in a new tab`}
        >
          <img
            className="project-screenshot-image"
            src={shot.image}
            alt={shot.alt || `${projectTitle} screenshot: ${shot.title}`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
              const fallback = event.currentTarget.nextElementSibling
              if (fallback) fallback.removeAttribute('hidden')
            }}
          />
          <div className="project-screenshot-frame project-screenshot-fallback" hidden>
            <span>{projectTitle}</span>
          </div>
        </a>
      ) : (
        <div className="project-screenshot-frame project-screenshot-fallback" aria-hidden="true">
          <span>{projectTitle}</span>
        </div>
      )}
      <strong>{shot.title}</strong>
      <p>{shot.description}</p>
      {hasImage ? <span className="project-screenshot-open-hint">Open full screenshot</span> : null}
    </article>
  )
}

function ProjectDetail() {
  const { projectSlug } = useParams()
  const project = getProjectBySlug(projectSlug)
  const caseStudy = getProjectCaseStudy(projectSlug)

  if (!project || !caseStudy) {
    return <Navigate to="/projects" replace />
  }

  return (
    <section className="page-hero page-hero-project-detail">
      <div className="site-container project-detail-layout">
        <header className="project-detail-hero card">
          <div className="project-detail-topline">
            <span className="project-status-badge">{caseStudy.status}</span>
            {project.featured ? <span className="project-featured-badge">Featured</span> : null}
          </div>

          <div className="section-heading">
            <p className="eyebrow">Project Case Study</p>
            <h2>{caseStudy.title}</h2>
            <p className="section-description">{caseStudy.overview}</p>
          </div>

          <div className="project-detail-actions">
            {caseStudy.primaryAction ? (
              caseStudy.primaryAction.type === 'contact' ? (
                <Link className="button button-primary" to={caseStudy.primaryAction.url}>
                  {caseStudy.primaryAction.label}
                </Link>
              ) : caseStudy.primaryAction.type === 'external' ? (
                <a
                  className="button button-primary"
                  href={caseStudy.primaryAction.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {caseStudy.primaryAction.label}
                </a>
              ) : (
                <Link className="button button-primary" to={caseStudy.primaryAction.url}>
                  {caseStudy.primaryAction.label}
                </Link>
              )
            ) : (
              <span className="project-link project-link-muted">No external link added.</span>
            )}
            <Link className="button button-secondary" to="/projects">
              Back to Projects
            </Link>
          </div>
        </header>

        <div className="project-detail-grid">
          <article className="card project-detail-card">
            <p className="card-label">Problem</p>
            <h3>What this project is solving</h3>
            <p>{caseStudy.problem}</p>
          </article>

          {caseStudy.audience?.length ? (
            <article className="card project-detail-card">
              <p className="card-label">Audience</p>
              <h3>Who this is designed for</h3>
              <ul className="project-detail-list">
                {caseStudy.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ) : null}

          <article className="card project-detail-card">
            <p className="card-label">My role</p>
            <h3>How I approached the build</h3>
            <p>{caseStudy.role}</p>
          </article>

          {caseStudy.tech?.length ? (
            <article className="card project-detail-card">
              <p className="card-label">Tech used</p>
              <h3>Tools and stack</h3>
              <ul className="tag-list" aria-label={`${caseStudy.title} tech stack`}>
                {caseStudy.tech.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ) : null}

          {caseStudy.features?.length ? (
            <article className="card project-detail-card">
              <p className="card-label">{caseStudy.featureLabel || 'Key features'}</p>
              <h3>{caseStudy.featureHeading || 'What the build emphasizes'}</h3>
              <ul className="project-detail-list">
                {caseStudy.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ) : null}

          {caseStudy.demonstrates?.length ? (
            <article className="card project-detail-card project-demonstrates-card">
              <p className="card-label">Employer readiness</p>
              <h3>What this project demonstrates</h3>
              <ul className="project-demonstrates-list">
                {caseStudy.demonstrates.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ) : null}

          {caseStudy.gallery?.length ? (
            <article className="card project-detail-card project-gallery-card">
              <p className="card-label">Screenshot gallery</p>
              <h3>{caseStudy.title} interface snapshots</h3>
              <div className="project-screenshot-gallery">
                {caseStudy.gallery.map((shot) => (
                  <ScreenshotCard
                    key={shot.title}
                    shot={shot}
                    projectTitle={caseStudy.title}
                  />
                ))}
              </div>
            </article>
          ) : null}

          {caseStudy.learned?.length ? (
            <article className="card project-detail-card">
              <p className="card-label">What I learned</p>
              <h3>Lessons from the project</h3>
              <ul className="project-detail-list">
                {caseStudy.learned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ) : null}

          {caseStudy.nextSteps?.length ? (
            <article className="card project-detail-card">
              <p className="card-label">Next improvements</p>
              <h3>Where the project can go next</h3>
              <ul className="project-detail-list">
                {caseStudy.nextSteps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>

        <section className="card project-nav-strip" aria-label="More case studies">
          <div className="project-nav-strip-heading">
            <p className="card-label">More case studies</p>
            <h3>Explore the other projects</h3>
          </div>

          <div className="project-nav-strip-grid">
            {projectCaseStudyOrder.map((item) => {
              const isCurrent = item.slug === projectSlug

              if (isCurrent) {
                return (
                  <div key={item.slug} className="project-nav-chip project-nav-chip-current">
                    <span>{item.title}</span>
                    <span className="project-nav-chip-note">Current</span>
                  </div>
                )
              }

              return (
                <Link key={item.slug} className="project-nav-chip" to={`/projects/${item.slug}`}>
                  {item.title}
                </Link>
              )
            })}
          </div>

          <Link className="text-link project-nav-back-link" to="/projects">
            Back to Projects
          </Link>
        </section>
      </div>
    </section>
  )
}

export default ProjectDetail
