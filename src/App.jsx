import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PageLoader from './components/PageLoader'
import About from './pages/About'
import Appointments from './pages/Appointments'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import Doctors from './pages/Doctors'
import Home from './pages/Home'
import Pharmacy from './pages/Pharmacy'
import Services from './pages/Services'

const PAGE_ROUTES = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/doctors', element: <Doctors /> },
  { path: '/pharmacy', element: <Pharmacy /> },
  { path: '/certificates', element: <Certificates /> },
  { path: '/appointments', element: <Appointments /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <Home /> },
]

/**
 * Root application layout with persistent Navbar, routed medical pages, and Footer.
 */
function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <PageLoader />
      <Navbar />
      <main className="flex-1 overflow-x-hidden">
        <Routes>
          {PAGE_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
