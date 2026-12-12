import { useState } from 'react'
import { techGroups } from '../../data/tech.js'

export default function TechShowcase() {
  const [active, setActive] = useState(techGroups[0].id)
  const group = techGroups.find((g) => g.id === active)

  return (
    <div className="tech-showcase">
      <div className="tech-tabs" role="tablist" aria-label="Technology areas">
        {techGroups.map((g) => (
          <button
            key={g.id}
            id={`tech-tab-${g.id}`}
            type="button"
            role="tab"
            aria-selected={g.id === active}
            aria-controls="tech-panel"
            tabIndex={g.id === active ? 0 : -1}
            className={`filter-button${g.id === active ? ' filter-button-active' : ''}`}
            onClick={() => setActive(g.id)}
            onKeyDown={(e) => {
              const i = techGroups.findIndex((x) => x.id === active)
              if (e.key === 'ArrowRight') setActive(techGroups[(i + 1) % techGroups.length].id)
              if (e.key === 'ArrowLeft') setActive(techGroups[(i - 1 + techGroups.length) % techGroups.length].id)
            }}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${group.id}`} className="card tech-panel">
        <p className="tech-blurb">{group.blurb}</p>
        <ul className="chip-row">
          {group.items.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <p className="tech-used">Used in: {group.usedIn.join(', ')}</p>
      </div>
    </div>
  )
}
