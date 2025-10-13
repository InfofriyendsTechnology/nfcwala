import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingSocialButtons from './FloatingSocialButtons'

function Layout() {
  return (
    <>
      <Header />
      <main role="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingSocialButtons />
    </>
  )
}

export default Layout
