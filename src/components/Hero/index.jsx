import { Link } from 'react-router-dom'
import { PhoneMockup } from '../DeviceMockup/index.jsx'

const heroScreens = [
  { name: 'Leftly', src: '/images/products/leftly-overview.webp', alt: 'Leftly app overview with demo data', height: 1040 },
]
const heroScreensSlotzy = [
  { name: 'Slotzy', src: '/images/products/slotzy-phone.webp', alt: 'Slotzy booking app home with demo data', height: 1040 },
]

export default function Hero() {
  return (
    <section className="hero-section hq-hero" id="home">
      <div className="site-container hq-hero-grid">
        <div className="hero-copy">
          <p className="hq-kicker">Software product founder</p>
          <h1>
            I build software products
            <span className="gradient-text"> from idea to release.</span>
          </h1>
          <p className="hero-text">
            I&apos;m Donavan McGee, the founder behind <strong>Slotzy</strong> and <strong>Leftly</strong>. I own the
            roadmap, direct AI-assisted engineering, and run quality assurance and releases, backed by a career in
            recruiting and HR operations.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#products">
              See the products
            </a>
            <Link className="button button-secondary" to="/contact">
              Get in touch
            </Link>
          </div>
          <ul className="hq-proof" aria-label="At a glance">
            <li>
              <strong>2</strong> products in active development
            </li>
            <li>
              <strong>Web apps</strong> with Android builds
            </li>
            <li>
              <strong>HR &amp; recruiting</strong> background
            </li>
          </ul>
        </div>

        <div className="hq-hero-visual" aria-label="Product previews">
          <div className="hq-float hq-float-a">
            <PhoneMockup tone="mint" screens={heroScreens} label="Leftly" />
          </div>
          <div className="hq-float hq-float-b">
            <PhoneMockup tone="blue" screens={heroScreensSlotzy} label="Slotzy" />
          </div>
        </div>
      </div>
    </section>
  )
}
