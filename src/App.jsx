import { Outlet, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { ResumeProvider } from './components/ResumeModal'
import { useSeo } from './hooks/useSeo'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import CaseStudy from './pages/CaseStudy'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function Layout() {
  useSeo()
  return (
    <ResumeProvider>
      <ScrollToTop />
      <Nav />
      <main id="top">
        <Outlet />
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
