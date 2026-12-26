import { Link } from 'react-router-dom'
import Reveal from '../Reveal/index.jsx'
import { PhoneMockup } from '../DeviceMockup/index.jsx'

const leftlyScreens = [
  { name: 'Overview', src: '/images/products/leftly-overview.webp', alt: 'Leftly overview screen showing money left over for the pay period, using demo data', height: 1040 },
  { name: 'Money Out', src: '/images/products/leftly-moneyout.webp', alt: 'Leftly Money Out screen listing bills, spending and subscriptions, using demo data', height: 1040 },
  { name: 'Plans', src: '/images/products/leftly-plans.webp', alt: 'Leftly Plans screen, using demo data', height: 1040 },
]
const slotzyScreens = [
  { name: 'Find a pro', src: '/images/products/slotzy-home.webp', alt: 'Slotzy home screen with search and kinds of business, using sample data', height: 1040 },
  { name: 'Pick a time', src: '/images/products/slotzy-times.webp', alt: 'Slotzy booking step with open times for the day, using sample data', height: 1040 },
  { name: 'Shop’s day', src: '/images/products/slotzy-today.webp', alt: 'Slotzy Today screen for the shop owner with the next appointment, using sample data', height: 1040 },
]

export default function ProductSpotlight({ product, reverse = false }) {
  const isSlotzy = product.slug === 'slotzy'
  const tone = isSlotzy ? 'blue' : 'mint'

  return (
    <article className={`spotlight tone-${tone}${reverse ? ' spotlight-reverse' : ''}`} id={product.slug}>
      <Reveal className="spotlight-copy">
        <p className="eyebrow">
          <span className={`status-badge status-${product.status.tone}`}>
            <span className="status-dot" aria-hidden="true" />
            {product.status.label}
          </span>
        </p>
        <h3 className="spotlight-title">{product.name}</h3>
        <p className="spotlight-tagline">{product.tagline}</p>
        <p>{product.summary}</p>
        <p className="spotlight-note">{product.status.note}</p>

        <ul className="spotlight-list">
          {product.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="chip-row" aria-label={`${product.name} technology`}>
          {product.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <p className="spotlight-facts">{product.facts.join(' · ')}</p>

        <div className="hero-actions">
          <Link className="button button-primary" to={product.link.to}>
            {product.link.label}
          </Link>
          {product.live ? (
            <a className="button button-secondary" href={product.live.href} target="_blank" rel="noopener noreferrer">
              {product.live.label}
            </a>
          ) : null}
        </div>
      </Reveal>

      <Reveal className="spotlight-visual" delay={120}>
        <PhoneMockup tone={tone} screens={isSlotzy ? slotzyScreens : leftlyScreens} label={product.name} />
        <p className="visual-caption">Real screens from the app, with sample data.</p>
      </Reveal>
    </article>
  )
}
