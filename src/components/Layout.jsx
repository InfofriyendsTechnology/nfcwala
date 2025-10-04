import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <>
      <Header />
      <main role="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
