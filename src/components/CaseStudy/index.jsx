import { Link, Navigate } from 'react-router-dom'
import Reveal from '../Reveal/index.jsx'
import Gallery from '../Gallery/index.jsx'
import { PhoneMockup, BrowserMockup } from '../DeviceMockup/index.jsx'
import ContactCTA from '../ContactCTA/index.jsx'
import SectionNav from '../SectionNav/index.jsx'
import TryIt from '../TryIt/index.jsx'
import useDocumentMeta from '../../hooks/useDocumentMeta.js'
import { caseStudies } from '../../data/caseStudies.js'

const sections = [
  ['overview', 'Overview'],
  ['whats-new', 'What’s new'],
  ['features', 'Features'],
  ['try', 'Try it'],
  ['walkthrough', 'Video'],
  ['gallery', 'Screens'],
  ['stack', 'Tech'],
  ['milestones', 'Milestones'],
  ['roadmap', 'Roadmap'],
  ['challenges', 'Challenges'],
]

function Section({ id, eyebrow, title, children }) {
  return (
    <section className="content-section cs-section" id={id}>
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

export default function CaseStudy({ slug }) {
  const cs = caseStudies[slug]
  useDocumentMeta(
    cs ? `${cs.name} case study | Donavan McGee` : 'Donavan McGee',
    cs ? `${cs.name}: ${cs.tagline} Product overview, features, tech stack, milestones, roadmap and lessons.` : undefined,
  )
  if (!cs) return <Navigate to="/projects" replace />

  const hero = cs.slug === 'slotzy' ? (
    <div className="visual-stack cs-hero-visual">
      <BrowserMockup tone={cs.tone} src="/images/products/slotzy-today-desktop.webp" alt="Slotzy Today screen for a shop owner on a computer, using sample data" url="Shop owner’s day (sample data)" />
      <PhoneMockup tone={cs.tone} screens={[{ name: 'Home', src: '/images/products/slotzy-home.webp', alt: 'Slotzy home screen for clients, using sample data', height: 1040 }]} label="Slotzy" />
    </div>
  ) : (
    <div className="visual-stack cs-hero-visual">
      <BrowserMockup tone={cs.tone} src={cs.desktopImage.src} alt={cs.desktopImage.alt} url={cs.desktopImage.url} />
      <PhoneMockup tone={cs.tone} screens={[{ name: 'Overview', src: '/images/products/leftly-overview.webp', alt: 'Leftly overview on a phone, using demo data', height: 1040 }]} label="Leftly" />
    </div>
  )

  return (
    <article className={`cs tone-${cs.tone}`}>
      <header className="cs-hero hero-section">
        <div className="site-container cs-hero-grid">
          <div className="cs-hero-copy">
            <Link className="cs-back" to="/projects">← All projects</Link>
            <p className="eyebrow">
              <span className={`status-badge status-${cs.status.tone}`}>
                <span className="status-dot" aria-hidden="true" />
                {cs.status.label}
              </span>
            </p>
            <h1>{cs.name}</h1>
            <p className="cs-tagline">{cs.tagline}</p>
            <p className="cs-status-summary">{cs.statusSummary}</p>
            <dl className="cs-facts">
              {cs.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="hero-actions">
              {cs.live ? (
                <a className="button button-primary" href={cs.live.href} target="_blank" rel="noopener noreferrer">{cs.live.label}</a>
              ) : (
                <a className="button button-primary" href="#walkthrough">Watch the walkthrough</a>
              )}
              <a className="button button-secondary" href="#gallery">See the screens</a>
            </div>
            {cs.live ? <p className="cs-tip">{cs.live.tip}</p> : null}
          </div>
          <div className="cs-hero-media">{hero}</div>
        </div>
      </header>

      <SectionNav sections={sections} label={`${cs.name} case study sections`} />

      <Section id="overview" eyebrow="Overview" title="What it is, and why.">
        <div className="cs-prose-grid">
          <Reveal className="card card-feature"><h3>Product overview</h3><p>{cs.overview}</p></Reveal>
          <Reveal className="card card-feature" delay={80}><h3>The problem</h3><p>{cs.problem}</p></Reveal>
          <Reveal className="card card-feature" delay={120}>
            <h3>Who it’s for</h3>
            <ul className="spotlight-list">{cs.audience.map((a) => <li key={a}>{a}</li>)}</ul>
          </Reveal>
          <Reveal className="card card-feature" delay={160}><h3>Product vision</h3><p>{cs.vision}</p></Reveal>
        </div>
      </Section>

      {cs.highlight ? (
        <Section id="highlight" eyebrow={cs.highlight.eyebrow} title={cs.highlight.title}>
          <Reveal className="card card-feature cs-highlight"><p>{cs.highlight.text}</p></Reveal>
        </Section>
      ) : null}

      <Section id="whats-new" eyebrow="What’s new" title={cs.recent.title}>
        <div className="cs-new">
          {cs.recent.items.map((item, i) => (
            <Reveal key={item.title} className="card" delay={(i % 2) * 80}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
        {cs.recent.note ? <p className="cs-note">{cs.recent.note}</p> : null}
      </Section>

      <Section id="features" eyebrow="What’s built" title="Implemented functionality.">
        <div className="cs-feature-grid">
          {cs.featureGroups.map((g, i) => (
            <Reveal key={g.title} className="card card-feature" delay={i * 80}>
              <h3>{g.title}</h3>
              <ul className="spotlight-list">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="try" eyebrow="Try it" title="A mini version you can use.">
        <TryIt only={cs.slug} />
      </Section>

      {cs.video ? (
        <Section id="walkthrough" eyebrow="Walkthrough" title="See it in action.">
          <Reveal className="cs-video">
            <video controls playsInline preload="metadata" poster={cs.video.poster} width="390" height="844" aria-describedby="video-caption">
              <source src={cs.video.mp4} type="video/mp4" />
              <source src={cs.video.webm} type="video/webm" />
              Your browser can’t play this video.
            </video>
            <p id="video-caption" className="visual-caption">{cs.video.caption}</p>
            <p className="cs-demo-note">{cs.demoNote}</p>
          </Reveal>
        </Section>
      ) : null}

      <Section id="gallery" eyebrow="Screens" title="Application screenshots.">
        <Gallery items={cs.gallery} source={cs.gallerySource} />
      </Section>

      <Section id="stack" eyebrow="Technology" title="Tech stack.">
        <div className="cs-stack">
          {cs.stack.map(([group, items]) => (
            <Reveal key={group} className="cs-stack-row">
              <p className="cs-stack-label">{group}</p>
              <ul className="chip-row">{items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="milestones" eyebrow="History" title="Development milestones.">
        <ol className="timeline">
          {cs.milestones.map((m, i) => (
            <Reveal as="li" key={m.date + m.title} className="timeline-item" delay={i * 40}>
              <p className="timeline-dates">{m.date}</p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="roadmap" eyebrow="Status and roadmap" title="Where it stands and what’s next.">
        <div className="cs-roadmap">
          {[['Done', cs.roadmap.done, 'done'], ['In progress', cs.roadmap.current, 'current'], ['Next', cs.roadmap.next, 'next']].map(([label, items, kind], i) => (
            <Reveal key={label} className={`card cs-road cs-road-${kind}`} delay={i * 80}>
              <h3>{label}</h3>
              <ul>{items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <p className="cs-note">{cs.roadmap.note}</p>
      </Section>

      <Section id="challenges" eyebrow="Engineering" title="Technical challenges and solutions.">
        <div className="cs-challenges">
          {cs.challenges.map((c, i) => (
            <Reveal key={c.title} className="card cs-challenge" delay={i * 50}>
              <h3>{c.title}</h3>
              <p><strong>Challenge.</strong> {c.problem}</p>
              <p><strong>Approach.</strong> {c.solution}</p>
            </Reveal>
          ))}
        </div>
        <p className="cs-note">Built with AI-assisted engineering under my direction. I define the product, review and test the changes, and decide when each release is ready.</p>
      </Section>

      <section className="content-section">
        <div className="site-container cs-more">
          <Link className="button button-secondary" to="/projects">All projects</Link>
          <Link className="button button-secondary" to={slug === 'slotzy' ? '/projects/leftly' : '/projects/slotzy'}>
            Next: {slug === 'slotzy' ? 'Leftly' : 'Slotzy'}
          </Link>
        </div>
      </section>

      <ContactCTA />
    </article>
  )
}
