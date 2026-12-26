import { Outlet, useLocation } from 'react-router-dom'
import Header from '../Header/index.jsx'
import Footer from '../Footer/index.jsx'
import AmbientBackground from '../AmbientBackground/index.jsx'
import BackToTopButton from '../BackToTopButton/index.jsx'
import ScrollManager from '../ScrollManager/index.jsx'

export default function SiteLayout() {
  const { pathname } = useLocation()

  return (
    <div className="site-shell">
      <AmbientBackground />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <div className="scroll-progress" aria-hidden="true" />
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
      <ScrollManager />
    </div>
  )
}
