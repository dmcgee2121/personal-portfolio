import { Link } from 'react-router-dom'

export default function ProjectCard({
  slug,
  title,
  description,
  tags,
  status,
  type,
  image,
  featured = false,
  actions = [],
}) {
  const caseStudyUrl = `/projects/${slug}`
  const hasCaseStudyAction = actions.some((action) => action.label === 'View Case Study')
  const cardActions = hasCaseStudyAction
    ? actions
    : [{ label: 'View Case Study', type: 'internal', url: caseStudyUrl }, ...actions]

  return (
    <article className={`card project-card${featured ? ' project-card-featured' : ''}`}>
      <Link
        className="project-card-link"
        to={caseStudyUrl}
        aria-label={`View ${title} case study`}
      >
        <div className={`project-media${image?.src ? ' project-media-shot' : ''}`} aria-hidden="true">
          {image?.src ? <img src={image.src} alt="" width="800" height="500" loading="lazy" decoding="async" /> : null}
          <div className="project-media-top">
            <span className="project-type-badge">{type}</span>
            {featured ? <span className="project-featured-badge">Featured</span> : null}
          </div>
          {image?.src ? null : (
            <div className="project-media-copy">
              <p className="project-media-label">{image?.label}</p>
              <strong>{image?.accent}</strong>
            </div>
          )}
        </div>

        <div className="project-header">
          <div>
            <p className="project-status">{status}</p>
            <h3>{title}</h3>
          </div>
        </div>

        <p>{description}</p>

        <ul className="tag-list" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </Link>

      <div className="project-links" aria-label={`${title} project links`}>
        {cardActions.length > 0 ? (
          cardActions.map((action) => {
            if (action.type === 'external') {
              return (
                <a
                  key={action.label}
                  className="project-action-button"
                  href={action.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {action.label}
                </a>
              )
            }

            return (
              <Link key={action.label} className="project-action-button" to={action.url}>
                {action.label}
              </Link>
            )
          })
        ) : (
          <span className="project-link project-link-muted">Links coming soon.</span>
        )}
      </div>
    </article>
  )
}
