import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle/index.jsx'
import Reveal from '../components/Reveal/index.jsx'
import TechShowcase from '../components/TechShowcase/index.jsx'
import useDocumentMeta from '../hooks/useDocumentMeta.js'

const principles = [
  ['Start with the person', 'Years of recruiting taught me to listen for what someone actually needs. I start every product from a real customer problem.'],
  ['Small, approved steps', 'Work is broken into scoped phases with a decision gate between them, so nothing ships by accident and nothing is lost.'],
  ['Test before trust', 'Unit tests, end-to-end tests and real phones all get a turn before I call something ready.'],
  ['Say what is true', 'Status labels say invite-only pilot or pre-launch, not “live”, when that is what they are.'],
]

function About() {
  useDocumentMeta(
    'About | Donavan McGee',
    'Donavan McGee is a software product founder and Senior Recruiter. He builds Slotzy and Leftly with AI-assisted engineering and runs the roadmap, testing and releases himself.',
  )

  return (
    <section className="page-hero page-hero-about">
      <div className="site-container about-layout">
        <header className="about-intro">
          <SectionTitle
            eyebrow="About"
            title="A recruiter who builds products."
            description="I run product roadmaps, quality assurance and releases for my own software, and I lead high-volume recruiting for my day job."
          />

          <div className="about-lead card">
            <div className="about-profile" aria-label="Profile initials">
              <div className="about-profile-initials">DM</div>
            </div>
            <div className="about-lead-copy">
              <p className="card-label">Profile</p>
              <h3>Donavan McGee</h3>
              <p>
                Founder of Slotzy and Leftly. Senior Recruiter. I&apos;m fascinated by technology and by turning real
                business problems into products people can use on their phones.
              </p>
            </div>
          </div>
        </header>

        <section className="about-article-grid" aria-label="My story">
          <Reveal className="card about-article">
            <p className="card-label">How it started</p>
            <h3>From MySpace pages to product roadmaps.</h3>
            <p>
              I&apos;ve been drawn to the web since customizing MySpace backgrounds before I realized I was coding. I
              wanted to be a creator, so I kept building, first small websites, then complete products.
            </p>
          </Reveal>
          <Reveal className="card about-article" delay={80}>
            <p className="card-label">How I work</p>
            <h3>I direct the product; AI helps build it.</h3>
            <p>
              I use AI coding assistants for much of the engineering. My job is deciding what to build, writing the
              scope, reviewing every change, testing on real devices and choosing when a release is ready. I
              don&apos;t claim to hand-write every line of code.
            </p>
          </Reveal>
          <Reveal className="card about-article" delay={120}>
            <p className="card-label">Why recruiting matters</p>
            <h3>People operations is product thinking.</h3>
            <p>
              Hiring at scale means understanding needs, running a process, reporting honestly and leading a team.
              Those are the same muscles a founder uses to run a roadmap.
            </p>
          </Reveal>
          <Reveal className="card about-article" delay={160}>
            <p className="card-label">What&apos;s next</p>
            <h3>Launch Leftly, mature Slotzy.</h3>
            <p>
              Leftly is preparing for Google Play and Slotzy is in an invite-only pilot. Both have phased roadmaps with
              decision gates. See the <Link to="/projects/leftly">Leftly</Link> and{' '}
              <Link to="/projects/slotzy">Slotzy</Link> case studies.
            </p>
          </Reveal>
        </section>

        <SectionTitle eyebrow="Principles" title="How I run projects." description="The habits behind both products." />
        <div className="section-grid section-grid-two">
          {principles.map(([title, text], i) => (
            <Reveal key={title} className="card card-feature" delay={i * 60}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>

        <SectionTitle
          eyebrow="Toolbox"
          title="What I work with."
          description="Technologies used across Slotzy, Leftly and this site. Pick an area to see the details."
        />
        <TechShowcase />
      </div>
    </section>
  )
}

export default About
