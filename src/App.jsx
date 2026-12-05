import { lazy, Suspense, useEffect } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { ResumeProvider } from './components/ResumeModal'
import { useSeo } from './hooks/useSeo'
import Home from './pages/Home'

// Other pages are separate files, fetched in the background once the first page is up,
// so moving between pages stays instant
const pages = {
  Projects: () => import('./pages/Projects'),
  About: () => import('./pages/About'),
  CaseStudy: () => import('./pages/CaseStudy'),
  Contact: () => import('./pages/Contact'),
  NotFound: () => import('./pages/NotFound'),
}
const Projects = lazy(pages.Projects)
const About = lazy(pages.About)
const CaseStudy = lazy(pages.CaseStudy)
const Contact = lazy(pages.Contact)
const NotFound = lazy(pages.NotFound)

/** Fetch the code for the page at this address (used before the first render). */
export function loadPageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return Promise.resolve()
  const load =
    path === '/projects' ? pages.Projects
    : path.startsWith('/projects/') ? pages.CaseStudy
    : path === '/about' ? pages.About
    : path === '/contact' ? pages.Contact
    : pages.NotFound
  return load().catch(() => {})
}

function usePrefetchPages() {
  useEffect(() => {
    const go = () => Object.values(pages).forEach((load) => load())
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2500))
    const id = idle(go, { timeout: 4000 })
    return () => (window.cancelIdleCallback || clearTimeout)(id)
  }, [])
}

function Layout() {
  useSeo()
  usePrefetchPages()
  return (
    <ResumeProvider>
      <ScrollToTop />
      <Nav />
      <main id="top">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </ResumeProvider>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
