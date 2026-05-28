import { Outlet } from 'react-router-dom'
import Header from '../Header/index.jsx'
import Footer from '../Footer/index.jsx'
import BackToTopButton from '../BackToTopButton/index.jsx'

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
