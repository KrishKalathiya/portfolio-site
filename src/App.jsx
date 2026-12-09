import { createBrowserRouter, Link, Outlet, RouterProvider, ScrollRestoration, useLocation, useMatches } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Work from './pages/Work'
import ProjectsPage from './pages/ProjectsPage'
import ProfessionalDevelopment from './pages/ProfessionalDevelopment'

function Layout() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)
  const pageTitle = useMatches().at(-1).handle.title

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  useEffect(() => {
    if (pathname !== previousPath.current) {
      const target = document.getElementById(hash.slice(1)) ?? document.getElementById('content')
      target.focus({ preventScroll: true })
      previousPath.current = pathname
    }
  }, [pathname, hash])

  return (
    <>
      <Navigation />
      <main className="wrap" id="content" tabIndex="-1"><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}

const router = createBrowserRouter([{
  element: <Layout />,
  children: [
    { index: true, element: <Home />, handle: { title: 'Krish Kalathiya | Automotive Software Engineer' } },
    { path: 'projects', element: <ProjectsPage />, handle: { title: 'Projects | Krish Kalathiya' } },
    { path: 'work', element: <Work />, handle: { title: 'Experience | Krish Kalathiya' } },
    { path: 'professional-development', element: <ProfessionalDevelopment />, handle: { title: 'Leadership and awards | Krish Kalathiya' } },
    { path: '*', handle: { title: 'Page not found | Krish Kalathiya' }, element: (
      <><h1 className="page-title">Page not found</h1><Link className="text-link" to="/">Return home →</Link></>
    ) },
  ],
}])

export default function App() {
  return <RouterProvider router={router} />
}
