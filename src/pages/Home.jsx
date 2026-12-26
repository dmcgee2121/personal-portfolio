import { Link } from 'react-router-dom'
import Hero from '../components/Hero/index.jsx'
import SectionTitle from '../components/SectionTitle/index.jsx'
import ProjectCard from '../components/ProjectCard/index.jsx'
import ContactCTA from '../components/ContactCTA/index.jsx'
import ProductSpotlight from '../components/ProductSpotlight/index.jsx'
import Lifecycle from '../components/Lifecycle/index.jsx'
import CountUp from '../components/CountUp/index.jsx'
import TryIt from '../components/TryIt/index.jsx'
import Reveal from '../components/Reveal/index.jsx'
import { products } from '../data/products.js'
import { projects } from '../data/projects.js'
import { career } from '../data/career.js'
import ResumeCTA from '../components/ResumeCTA/index.jsx'

// Earlier work stays visible, but as supporting history rather than the headline.
const previousWork = projects.filter((p) => ['shopora', 'quickbite'].includes(p.slug))

function Home() {
  return (
    <>
      <Hero />

      <section className="content-section" id="products">
        <div className="site-container">
          <SectionTitle
            eyebrow="Flagship products"
            title="What I'm building right now."
            description="Two products I conceived, designed and direct end to end. Status labels reflect where each one honestly stands today."
          />
          <div className="spotlight-stack">
            {products.map((product, i) => (
              <ProductSpotlight key={product.slug} product={product} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="try">
        <div className="site-container">
          <SectionTitle
            eyebrow="Try it"
            title="Tap around for yourself."
            description="A small working taste of the problem each product solves."
          />
          <TryIt />
        </div>
      </section>

      <section className="content-section" id="how-i-build">
        <div className="site-container">
          <SectionTitle
            eyebrow="How I build"
            title="A product lifecycle I run myself."
            description="I'm the product owner and release manager. AI assistants speed up the engineering, and I stay accountable for scope, quality and every release decision."
          />
          <Lifecycle />
          <Reveal className="card honesty-note">
            <p className="card-label">A plain-language note</p>
            <p>
              I&apos;m not a traditional software engineer, and I don&apos;t claim to hand-write every line of code. I
              work with AI coding tools, and my value is in knowing what to build, directing the work, testing it on
              real devices and deciding when it&apos;s ready.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="content-section" id="background">
        <div className="site-container">
          <SectionTitle
            eyebrow="Background"
            title="Recruiting and HR leadership, now applied to product."
            description="I'm currently a Senior Recruiter leading high-volume hiring, with earlier years in HR coordination, training and operations supervision. That experience shapes how I run software projects."
          />
          <div className="stat-grid">
            {[
              ['1,800+', 'employees supported across three facilities through recruiting and workforce planning'],
              ['100+ → ~25', 'open vacancies reduced while improving interview and headcount reporting'],
              ['200+', 'employees trained, and 100+ new hires onboarded monthly, as a training supervisor'],
            ].map(([figure, text], i) => (
              <Reveal key={figure} className="card stat-card" delay={i * 80}>
                <p className="stat-figure"><CountUp text={figure} /></p>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
          <ol className="timeline" aria-label="Recent roles">
            {career.slice(0, 2).map((item, i) => (
              <Reveal as="li" key={`${item.org}-${item.role}`} className="timeline-item" delay={i * 60}>
                <p className="timeline-dates">{item.dates}</p>
                <h3>{item.role}</h3>
                <p className="timeline-org">{item.org}</p>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </ol>
          <p className="timeline-edu">
            <Link className="text-link" to="/experience">See my full work history</Link>
          </p>
          <div className="section-grid section-grid-three">
            {[
              ['Understanding people', 'Recruiting means listening closely to what someone actually needs. I bring that to customer problems and product decisions.'],
              ['Running operations', 'Workday, reporting and process improvement taught me follow-through. That discipline keeps a roadmap on track.'],
              ['Leading and communicating', 'Supervising a team and partnering with plant leadership translates directly to managing a product and its releases.'],
            ].map(([title, text], i) => (
              <Reveal key={title} className="card card-feature" delay={i * 80}>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="previous-work">
        <div className="site-container">
          <SectionTitle
            eyebrow="Previous work"
            title="Earlier projects."
            description="Where I started building. These sit behind my current flagship products."
          />
          <div className="section-grid section-grid-two">
            {previousWork.map((project) => (
              <ProjectCard key={project.slug} {...project} featured={false} />
            ))}
          </div>
        </div>
      </section>

      <ResumeCTA
        heading="Want the full résumé?"
        description="Download my résumé for the complete work history, systems experience and education."
        resumeHref="/Donavan_McGee_Resume.pdf"
      />

      <ContactCTA />
    </>
  )
}

export default Home
