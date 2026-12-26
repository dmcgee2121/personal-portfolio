import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { PhoneMockup } from '../DeviceMockup/index.jsx'

const heroScreens = [
  { name: 'Leftly', src: '/images/products/leftly-overview.webp', alt: 'Leftly app overview with demo data', height: 1040 },
]
const heroScreensSlotzy = [
  { name: 'Slotzy', src: '/images/products/slotzy-home.webp', alt: 'Slotzy home screen with search and kinds of business, using sample data', height: 1040 },
]

export default function Hero() {
  const tiltRef = useRef(null)

  // Leans the phones gently toward the mouse. Touch and reduced-motion visitors keep them still (see pop.css).
  function tilt(event) {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    tiltRef.current.style.setProperty('--tilt-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
    tiltRef.current.style.setProperty('--tilt-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  function settle() {
    tiltRef.current.style.removeProperty('--tilt-x')
    tiltRef.current.style.removeProperty('--tilt-y')
  }

  return (
    <section className="hero-section hq-hero" id="home" onPointerMove={tilt} onPointerLeave={settle}>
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
          <div className="hq-tilt" ref={tiltRef}>
            <div className="hq-float hq-float-a">
              <PhoneMockup tone="mint" screens={heroScreens} label="Leftly" />
            </div>
            <div className="hq-float hq-float-b">
              <PhoneMockup tone="blue" screens={heroScreensSlotzy} label="Slotzy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
