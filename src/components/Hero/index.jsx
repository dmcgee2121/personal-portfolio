import { Link } from 'react-router-dom'

export default function Hero({
  name,
  title,
  pitch,
  primaryCta,
  secondaryCta,
  tertiaryCta,
  highlights,
}) {
  return (
    <section className="hero-section" id="home">
      <div className="site-container hero-grid hero-grid-home">
        <div className="hero-copy">
          <p className="hero-name">{name}</p>
          <h1>{title}</h1>
          <p className="hero-text">{pitch}</p>

          <div className="hero-actions">
            <Link className="button button-primary" to={primaryCta.href}>
              {primaryCta.label}
            </Link>
            <Link className="button button-secondary" to={secondaryCta.href}>
              {secondaryCta.label}
            </Link>
            {tertiaryCta ? (
              <Link className="button button-tertiary" to={tertiaryCta.href}>
                {tertiaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>

        <aside className="hero-panel hero-panel-home" aria-label="Portfolio snapshot">
          <p className="panel-kicker">Positioning</p>
          <h2>Self-driven builder with practical project momentum.</h2>
          <p>
            I combine professional communication and coordination strengths with
            focused front-end learning through hands-on React and Vite projects.
          </p>

          <div className="panel-list">
            {highlights.slice(0, 3).map((item) => (
              <div key={item.title} className="panel-list-item">
                <span className="panel-dot" aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
