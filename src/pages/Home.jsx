import { Link } from 'react-router-dom'
import Hero from '../components/Hero/index.jsx'
import SectionTitle from '../components/SectionTitle/index.jsx'
import SkillCard from '../components/SkillCard/index.jsx'
import ProjectCard from '../components/ProjectCard/index.jsx'
import ResumeCTA from '../components/ResumeCTA/index.jsx'
import ContactCTA from '../components/ContactCTA/index.jsx'
import { skills } from '../data/skills.js'
import { projects } from '../data/projects.js'
import { experience } from '../data/experience.js'

const heroHighlights = [
  {
    title: 'Self-driven builder',
    description: 'I learn by researching, building, testing, and improving through trial and error.',
  },
  {
    title: 'Technology-focused',
    description: 'I am actively growing in React, Vite, JavaScript, and practical web workflows.',
  },
  {
    title: 'Employer-ready direction',
    description: 'Actively seeking entry-level Front-End Developer, Junior Developer, and QA Tester roles.',
  },
]

const contactLinks = [
  {
    label: 'LinkedIn',
    value: 'www.linkedin.com/in/donavan-mcgee-11457075',
    href: 'https://www.linkedin.com/in/donavan-mcgee-11457075',
  },
]

function Home() {
  const featuredProjects = projects.filter((project) => project.featured)
  const secondaryProjects = projects.filter((project) => !project.featured)

  return (
    <>
      <Hero
        name="Donavan McGee"
        title="Front-End Project Builder | React Project Builder | Recruiter"
        pitch="I am a self-taught builder actively seeking entry-level Front-End Developer, Junior Developer, QA Tester, and technology-adjacent opportunities. I learn through research, hands-on building, trial and error, and practical problem solving."
        primaryCta={{ label: 'View My Work', href: '/projects' }}
        secondaryCta={{ label: 'View Experience', href: '/experience' }}
        tertiaryCta={{ label: 'Contact Me', href: '/contact' }}
        highlights={heroHighlights}
      />

      <section className="content-section">
        <div className="site-container">
          <SectionTitle
            eyebrow="About"
            title="Professional, self-driven, and always learning."
            description="I am a determined professional with a passion for technology, computers, and web development. My HR and recruiting background supports how I communicate, stay organized, and collaborate."
          />

          <div className="section-grid section-grid-two">
            <article className="card card-feature card-spotlight">
              <h3>Self-driven professional, always seeking knowledge and information.</h3>
              <p>
                I started building websites because I wanted to become a creator. I am
                fascinated by both old and new ideas in web development, and I keep
                improving through focused practice and hands-on project work.
              </p>
            </article>

            <article className="card card-feature card-action">
              <p className="card-label">Next step</p>
              <h3>See the fuller background and work style.</h3>
              <p>
                The About page shares my journey, current technical learning path, and
                the type of entry-level opportunities I am pursuing now.
              </p>
              <Link className="button button-secondary" to="/about">
                View About
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="site-container">
          <SectionTitle
            eyebrow="Skills"
            title="Technical growth and professional strengths."
            description="I am actively building technical depth while applying communication, organization, and problem-solving strengths from recruiting and HR operations."
          />

          <div className="section-grid section-grid-three section-grid-skills">
            {skills.map((skill) => (
              <SkillCard key={skill.title} {...skill} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="site-container">
          <SectionTitle
            eyebrow="Featured Projects"
            title="Featured work ready for employer review."
            description="Slotzy and ShopOra are my main focus projects, with QuickBite currently in a coming-soon phase."
          />

          <div className="section-grid section-grid-three">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>

          <div className="section-grid section-grid-two content-subsection">
            {secondaryProjects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="site-container">
          <SectionTitle
            eyebrow="Experience"
            title="A short timeline of relevant experience."
            description="A quick scan of recruiting, HR operations, staffing coordination, reporting, and current front-end learning work."
          />

          <div className="experience-preview">
            {experience.map((item) => (
              <article key={`${item.company}-${item.jobTitle}`} className="card experience-card">
                <p className="card-label">{item.dateRange}</p>
                <h3>{item.jobTitle}</h3>
                <p className="experience-company">{item.company}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ResumeCTA
        description="Download my resume or reach out directly if you would like a faster overview of my background and project work."
      />

      <ContactCTA email="dmcgee2121@gmail.com" links={contactLinks} />
      {/* Keep the public contact surfaces simple until the final outreach links are ready. */}
    </>
  )
}

export default Home
