import { useMemo, useState } from 'react'
import SectionTitle from '../components/SectionTitle/index.jsx'
import ProjectCard from '../components/ProjectCard/index.jsx'
import useDocumentMeta from '../hooks/useDocumentMeta.js'
import { projects, projectTypes } from '../data/projects.js'

function Projects() {
  useDocumentMeta(
    'Projects | Donavan McGee',
    'Flagship products Slotzy and Leftly, plus earlier projects Shopora and QuickBite.',
  )
  const [activeType, setActiveType] = useState('All')

  const filtered = useMemo(
    () => (activeType === 'All' ? projects : projects.filter((p) => p.type === activeType)),
    [activeType],
  )
  const flagship = filtered.filter((p) => ['slotzy', 'leftly'].includes(p.slug))
  const previous = filtered.filter((p) => !['slotzy', 'leftly'].includes(p.slug))

  return (
    <section className="page-hero page-hero-projects">
      <div className="site-container">
        <div className="projects-intro">
          <SectionTitle
            eyebrow="Projects"
            title="Products and earlier work."
            description="Slotzy and Leftly are the products I’m building now. Earlier projects are where I started."
          />
        </div>

        <div className="project-filters" role="group" aria-label="Filter by project type">
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={activeType === type}
              className={`filter-button${activeType === type ? ' filter-button-active' : ''}`}
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {flagship.length ? (
          <>
            <h2 className="projects-group-title">Flagship products</h2>
            <div className="projects-grid">
              {flagship.map((project) => (
                <ProjectCard key={project.slug} {...project} />
              ))}
            </div>
          </>
        ) : null}

        {previous.length ? (
          <>
            <h2 className="projects-group-title">Previous work</h2>
            <div className="projects-grid">
              {previous.map((project) => (
                <ProjectCard key={project.slug} {...project} featured={false} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}

export default Projects
