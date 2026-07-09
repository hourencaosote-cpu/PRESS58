import { Outlet } from 'react-router-dom'
import SiteNav from './SiteNav'
import SiteFooter from './SiteFooter'
import ScrollToTop from './ScrollToTop'

export default function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <SiteNav />
      <main id="top">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
