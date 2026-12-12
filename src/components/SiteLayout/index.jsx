import { Outlet } from 'react-router-dom'
import Header from '../Header/index.jsx'
import Footer from '../Footer/index.jsx'
import AmbientBackground from '../AmbientBackground/index.jsx'
import BackToTopButton from '../BackToTopButton/index.jsx'

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <AmbientBackground />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
