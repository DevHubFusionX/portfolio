import { lazy, Suspense, useEffect } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import StickyActionBar from './components/StickyActionBar'
import { ResumeProvider } from './components/ResumeModal'
import { useSeo } from './hooks/useSeo'
import { landingPages } from './data/landingPages'
import Home from './pages/Home'

// Other pages are separate files, fetched in the background once the first page is up,
// so moving between pages stays instant
const pages = {
  Projects: () => import('./pages/Projects'),
  About: () => import('./pages/About'),
  CaseStudy: () => import('./pages/CaseStudy'),
  Contact: () => import('./pages/Contact'),
  Pricing: () => import('./pages/Pricing'),
  ServiceLandingPage: () => import('./pages/ServiceLandingPage'),
  BlogIndex: () => import('./pages/BlogIndex'),
  GuidePage: () => import('./pages/GuidePage'),
  NotFound: () => import('./pages/NotFound'),
}
const Projects = lazy(pages.Projects)
const About = lazy(pages.About)
const CaseStudy = lazy(pages.CaseStudy)
const Contact = lazy(pages.Contact)
const Pricing = lazy(pages.Pricing)
const ServiceLandingPage = lazy(pages.ServiceLandingPage)
const BlogIndex = lazy(pages.BlogIndex)
const GuidePage = lazy(pages.GuidePage)
const NotFound = lazy(pages.NotFound)

const landingPaths = new Set(landingPages.map((p) => p.path))

/** Fetch the code for the page at this address (used before the first render). */
export function loadPageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return Promise.resolve()
  const load =
    path === '/projects' ? pages.Projects
    : path.startsWith('/projects/') ? pages.CaseStudy
    : path === '/about' ? pages.About
    : path === '/contact' ? pages.Contact
    : path === '/website-prices-nigeria' || path === '/pricing' ? pages.Pricing
    : path === '/blog' ? pages.BlogIndex
    : path.startsWith('/blog/') ? pages.GuidePage
    : landingPaths.has(path) ? pages.ServiceLandingPage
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
      <StickyActionBar />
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
        <Route path="website-prices-nigeria" element={<Pricing />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="blog" element={<BlogIndex />} />
        <Route path="blog/:slug" element={<GuidePage />} />
        {landingPages.map((lp) => (
          <Route key={lp.path} path={lp.path.slice(1)} element={<ServiceLandingPage page={lp} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
