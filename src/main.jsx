import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import App, { loadPageFor } from './App'
import './index.css'
import { initSmoothScroll } from './lib/smoothScroll'

initSmoothScroll()

// Get this page's code first, so the loading screen lifts onto a finished page
loadPageFor(location.pathname).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      {/* Visitor stats (Vercel Web Analytics): no cookies, counts pages and where people came from */}
      <Analytics />
    </StrictMode>,
  )

  // Tell the loading screen (in index.html) that the app is on screen
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__appMounted = true }))
})
