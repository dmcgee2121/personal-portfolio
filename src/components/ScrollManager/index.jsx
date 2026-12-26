import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Opens each new page at the top, or at the #section in the link.
// Back and forward are left alone so the browser can restore the old position.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, navigationType])

  return null
}
