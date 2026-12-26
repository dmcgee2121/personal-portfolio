import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, NavLink } from 'react-router-dom'
import prefersReducedMotion from '../../hooks/prefersReducedMotion.js'

const navItems = [
  { href: '/', label: 'Home', end: true },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  function toggleTheme(event) {
    const next = theme === 'dark' ? 'light' : 'dark'
    if (!document.startViewTransition || prefersReducedMotion()) {
      setTheme(next)
      return
    }

    // Spread the new colors out in a circle from the button.
    const box = event.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(() => {
      document.documentElement.dataset.theme = next
      flushSync(() => setTheme(next))
    })
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 450, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
        )
      })
      // The browser may skip the effect (for example in a hidden tab); the theme still changes.
      .catch(() => {})
  }

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link
          className="brand"
          to="/"
          aria-label="Donavan McGee home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">DM</span>
          <span className="brand-text">
            <strong>Donavan McGee</strong>
            <span>Software product founder</span>
          </span>
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
              )}
            </svg>
          </button>

          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`site-nav${menuOpen ? ' site-nav-open' : ''}`}
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="nav-cta nav-cta-inline" to="/contact" onClick={() => setMenuOpen(false)}>
            Contact Me
          </Link>
        </nav>
      </div>
    </header>
  )
}
