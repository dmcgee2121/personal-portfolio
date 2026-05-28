import { useMemo, useState } from 'react'
import SectionTitle from '../components/SectionTitle/index.jsx'
import ProjectCard from '../components/ProjectCard/index.jsx'
import { projects, projectTypes } from '../data/projects.js'

function Projects() {
  const [activeType, setActiveType] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeType === 'All') {
      return projects
    }

    return projects.filter((project) => project.type === activeType)
  }, [activeType])

  return (
    <section className="page-hero page-hero-projects">
      <div className="site-container">
        <div className="projects-intro">
          <SectionTitle
            eyebrow="Projects"
            title="Selected projects and concepts."
            description="Slotzy and ShopOra are the two anchor projects, followed by QuickBite (Coming Soon) and the supporting Personal Portfolio build."
          />

          <article className="card page-card projects-summary">
            <p className="card-label">Portfolio preview</p>
            <h3>Two featured builds with active supporting concepts.</h3>
            <p>
              Slotzy and ShopOra lead the portfolio right now while QuickBite and
              Personal Portfolio continue to evolve.
            </p>
          </article>
        </div>

        <div className="project-filters" role="tablist" aria-label="Project types">
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-button${activeType === type ? ' filter-button-active' : ''}`}
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
