import { useEffect, useRef, useState } from 'react'

// Sticky chips for long pages. Highlights the section being read.
export default function SectionNav({ sections, label }) {
  const [active, setActive] = useState(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      // A thin line a third of the way down the screen decides the current section.
      { rootMargin: '-33% 0px -66% 0px' },
    )
    sections.forEach(([id]) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [sections])

  // Keep the current chip visible by scrolling the strip only, never the page.
  useEffect(() => {
    const list = listRef.current
    const chip = list?.querySelector('[aria-current]')
    if (chip) list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav className="section-nav" aria-label={label}>
      <div className="site-container section-nav-list" ref={listRef}>
        {sections.map(([id, name]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{name}</a>
        ))}
      </div>
    </nav>
  )
}
