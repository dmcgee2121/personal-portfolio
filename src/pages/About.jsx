import SectionTitle from '../components/SectionTitle/index.jsx'

const statCards = [
  { label: 'Current focus', value: 'Entry-level Front-End, Junior Dev, and QA Tester roles' },
  { label: 'Learning path', value: 'React, Vite, JavaScript, HTML, CSS, and AI-assisted coding' },
  { label: 'Work approach', value: 'Research, trial and error, and hands-on problem solving' },
  { label: 'Opportunity type', value: 'Remote, hybrid, local, and other flexible opportunities' },
]

const sections = [
  {
    title: 'Personal intro',
    body: 'I am Donavan McGee, a determined professional with a strong passion for technology, computers, and exploring ideas old and new.',
  },
  {
    title: 'How it started',
    body: 'I started building websites because I wanted to become a creator. I have been fascinated with web development since the days of customizing MySpace backgrounds before I realized I was coding.',
  },
  {
    title: 'How I learn',
    body: 'I am self-taught and learned through research, trial and error, hands-on building, and solving problems instead of waiting for someone to tell me what to do.',
  },
  {
    title: 'Current learning stack',
    body: 'I am currently learning and applying Vite, React, HTML, CSS, JavaScript, and coding with AI to build cleaner and more useful interfaces.',
  },
  {
    title: 'Career direction',
    body: 'I am actively seeking entry-level Front-End Developer, Junior Developer, QA Tester, and technology-adjacent opportunities.',
  },
  {
    title: 'Supporting strengths',
    body: 'My recruiting and HR operations background remains a strong support layer: communication, organization, detail management, and dependable follow-through.',
  },
]

function About() {
  return (
    <section className="page-hero page-hero-about">
      <div className="site-container about-layout">
        <header className="about-intro">
          <SectionTitle
            eyebrow="About"
            title="Self-taught, determined, and technology-focused."
            description="This page gives a clear employer-facing view of my story, learning approach, and current direction."
          />

          <div className="about-lead card">
            <div className="about-profile" aria-label="Profile image placeholder">
              <div className="about-profile-initials">DM</div>
            </div>

            <div className="about-lead-copy">
              <p className="card-label">Profile</p>
              <h3>Donavan McGee</h3>
              <p>
                A self-driven builder with a passion for technology and practical web
                projects, actively pursuing entry-level opportunities.
              </p>
            </div>
          </div>
        </header>

        <section className="about-stats" aria-label="Profile statistics">
          {statCards.map((stat) => (
            <article key={stat.label} className="card about-stat-card">
              <p className="card-label">{stat.label}</p>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </section>

        <section className="about-article-grid" aria-label="About content">
          {sections.map((section) => (
            <article key={section.title} className="card about-article">
              <p className="card-label">{section.title}</p>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </section>
      </div>
    </section>
  )
}

export default About
