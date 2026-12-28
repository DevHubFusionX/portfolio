import images from './images.json'
import { projects, websites } from './site'

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))
const byName = Object.fromEntries(websites.map((w) => [w.name, w]))

const full = (raw) => images[raw]?.src || raw
const small = (raw) => images[raw]?.small || full(raw)

/**
 * Projects for the desktop 3D Carousel Tree:
 * - Outer tree uses lightweight 720px WebP covers (~12-20 KB each) for instant GPU upload.
 * - Clicking any project zooms in and loads full 1440px WebP section screenshots on demand.
 */
export const showcaseTree = [
  {
    id: 'nemvol',
    title: bySlug.nemvol?.company || 'Nemvol',
    sector: bySlug.nemvol?.sector || 'Product studio',
    summary: 'Studio website, scroll-led founder story, service tiers and live product showcase.',
    accent: bySlug.nemvol?.accent || '#2563eb',
    to: '/projects/nemvol',
    cover: small('/img/nemvol/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/nemvol/home-hero.jpg' },
      { label: 'Founder pain points', raw: '/img/nemvol/home-why-2.jpg' },
      { label: 'Four timed services', raw: '/img/nemvol/home-services.jpg' },
      { label: 'Product showcase', raw: '/img/nemvol/home-products-3.jpg' },
      { label: 'Founder testimonial', raw: '/img/nemvol/home-testimonials.jpg' },
      { label: 'Enquiry brief flow', raw: '/img/nemvol/contact.jpg' },
    ],
  },
  {
    id: 'darafort',
    title: bySlug.darafort?.company || 'Darafort',
    sector: bySlug.darafort?.sector || 'Cold-chain logistics',
    summary: '36-state cold-chain network with instant freight-rate calculator and DaraOS pages.',
    accent: bySlug.darafort?.accent || '#0056B8',
    to: '/projects/darafort',
    cover: small('/img/darafort/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/darafort/home-hero.jpg' },
      { label: 'The problem today', raw: '/img/darafort/home-how-it-works.jpg' },
      { label: 'Cargo use cases', raw: '/img/darafort/home-services.jpg' },
      { label: 'Freight-rate calculator', raw: '/img/darafort/booking-calculator.jpg' },
      { label: 'DaraOS platform UI', raw: '/img/darafort/platform.jpg' },
      { label: 'Enterprise lead form', raw: '/img/darafort/contact.jpg' },
    ],
  },
  {
    id: 'darafort-climate',
    title: bySlug['darafort-climate']?.company || 'Darafort Climate',
    sector: bySlug['darafort-climate']?.sector || 'Climate infrastructure',
    summary: 'Solar refrigeration, electric transit and live hub telemetry across two core pages.',
    accent: '#0ea5e9',
    to: '/projects/darafort-climate',
    cover: small('/img/darafort-climate/home-hero.jpg'),
    sections: [
      { label: 'Technology hero', raw: '/img/darafort-climate/home-hero.jpg' },
      { label: 'Problem & shift', raw: '/img/darafort-climate/home-problem-solution.jpg' },
      { label: 'Core climate pillars', raw: '/img/darafort-climate/home-pillars.jpg' },
      { label: 'DaraOS intelligence', raw: '/img/darafort-climate/home-daraos.jpg' },
      { label: 'Target industries', raw: '/img/darafort-climate/home-industries.jpg' },
      { label: 'Climate hub operations', raw: '/img/darafort-climate/infrastructure-hub.jpg' },
      { label: 'Measurable impact', raw: '/img/darafort-climate/infrastructure-impact.jpg' },
    ],
  },
  {
    id: 'pango',
    title: bySlug.pango?.company || 'Pango',
    sector: bySlug.pango?.sector || 'AI · E-commerce operations',
    summary: 'YC-backed Agentic OS for e-commerce delivery, returns, tracking, support and 100+ carriers.',
    accent: '#3b82f6',
    to: '/projects/pango',
    cover: small('/img/pango/home-hero.jpg'),
    sections: [
      { label: 'Hero & live agents', raw: '/img/pango/home-hero.jpg' },
      { label: 'Agent bento & brands', raw: '/img/pango/home-bento-brands.jpg' },
      { label: 'Agentic OS hub', raw: '/img/pango/home-agentic-os.jpg' },
      { label: 'Integrations & stack', raw: '/img/pango/home-integrations.jpg' },
      { label: 'Brand testimonials', raw: '/img/pango/home-testimonials.jpg' },
      { label: 'Founder vision', raw: '/img/pango/home-vision.jpg' },
      { label: 'Demo booking & FAQ', raw: '/img/pango/home-demo-faq.jpg' },
    ],
  },
  {
    id: 'bannerbear',
    title: bySlug.bannerbear?.company || 'Bannerbear',
    sector: bySlug.bannerbear?.sector || 'API · Media automation',
    summary: 'API & automation platform for template-based image, video and PDF rendering via REST, Zapier and MCP.',
    accent: '#16a34a',
    to: '/projects/bannerbear',
    cover: small('/img/bannerbear/home-hero.jpg'),
    sections: [
      { label: 'Hero & pipeline', raw: '/img/bannerbear/home-hero.jpg' },
      { label: 'Image & Video APIs', raw: '/img/bannerbear/home-generation-apis.jpg' },
      { label: 'Templates & integrations', raw: '/img/bannerbear/home-templates-integrations.jpg' },
      { label: 'AI & Zapier workflows', raw: '/img/bannerbear/home-ai-automation.jpg' },
      { label: 'Developer REST API', raw: '/img/bannerbear/home-rest-api.jpg' },
      { label: 'Industry solutions', raw: '/img/bannerbear/home-solutions.jpg' },
      { label: 'Free trial CTA', raw: '/img/bannerbear/home-trial-cta.jpg' },
    ],
  },
  {
    id: 'dremcell',
    title: bySlug.dremcell?.company || 'Dremcell',
    sector: bySlug.dremcell?.sector || 'Solar energy & clean tech',
    summary: 'Solar installation website, 36-state appliance load calculator, PDF spec export and WhatsApp survey flow.',
    accent: '#65c941',
    to: '/projects/dremcell',
    cover: small('/img/dremcell/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/dremcell/home-hero.jpg' },
      { label: 'Why go solar & fuel spend', raw: '/img/dremcell/home-why-solar.jpg' },
      { label: 'Core solar services', raw: '/img/dremcell/home-services.jpg' },
      { label: 'Interactive load calculator', raw: '/img/dremcell/calculator.jpg' },
      { label: 'Recent installations', raw: '/img/dremcell/about-installations.jpg' },
      { label: 'Client stories', raw: '/img/dremcell/home-testimonials.jpg' },
      { label: 'Site survey booking', raw: '/img/dremcell/contact-survey.jpg' },
    ],
  },
  {
    id: 'moderates-textile',
    title: bySlug['moderates-textile']?.company || 'Moderate’s Textile',
    sector: bySlug['moderates-textile']?.sector || 'E-commerce · Fabrics & clothing',
    summary: 'Online fabric & clothing store with a filterable 68-product catalogue and one-tap WhatsApp ordering.',
    accent: '#22c55e',
    to: '/projects/moderates-textile',
    cover: small('/img/moderates-textile/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/moderates-textile/home-hero.jpg' },
      { label: 'Best sellers', raw: '/img/moderates-textile/home-best-sellers.jpg' },
      { label: 'Product catalogue', raw: '/img/moderates-textile/products-catalog.jpg' },
      { label: 'Filters & sorting', raw: '/img/moderates-textile/products-filter.jpg' },
      { label: 'Product page', raw: '/img/moderates-textile/product-detail.jpg' },
      { label: 'Why choose us', raw: '/img/moderates-textile/home-why.jpg' },
      { label: 'Customer reviews', raw: '/img/moderates-textile/home-testimonies.jpg' },
      { label: 'Wholesale contact', raw: '/img/moderates-textile/contact-business.jpg' },
    ],
  },
  /* {
    id: 'brdgr',
    title: bySlug.brdgr?.company || 'Brdgr',
    sector: bySlug.brdgr?.sector || 'B2B partnership platform',
    summary: 'Two-sided affiliate & broker ledger explained through sticky screens and a 6-step stepper.',
    accent: bySlug.brdgr?.accent || '#0364FF',
    to: '/projects/brdgr',
    cover: small('/img/brdgr/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/brdgr/home-hero.jpg' },
      { label: 'Why partnerships break', raw: '/img/brdgr/home-problem.jpg' },
      { label: 'The company desk', raw: '/img/brdgr/home-desk-1.jpg' },
      { label: 'Six-step stepper', raw: '/img/brdgr/home-how-it-works.jpg' },
      { label: 'Platform rules bento', raw: '/img/brdgr/home-enforces.jpg' },
      { label: 'Demo request form', raw: '/img/brdgr/request-demo.jpg' },
    ],
  }, */
  {
    id: 'zuwa',
    title: bySlug.zuwa?.company || 'Zuwa',
    sector: bySlug.zuwa?.sector || 'Fintech · Bills & escrow',
    summary: 'Launch website for a Nigerian money app covering bills, wallets and escrow safety.',
    accent: '#10b981',
    to: '/projects/zuwa',
    cover: small('/img/zuwa/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/zuwa/home-hero.jpg' },
      { label: 'Instant bill cards', raw: '/img/zuwa/home-bills.jpg' },
      { label: 'Wallet & budgets', raw: '/img/zuwa/home-wallet.jpg' },
      { label: 'Tiers & escrow safety', raw: '/img/zuwa/home-security.jpg' },
      { label: 'Early-access banner', raw: '/img/zuwa/home-cta.jpg' },
    ],
  },
  {
    id: 'blynqe',
    title: byName.blynQe?.name || 'blynQe',
    sector: 'Dating app',
    summary: 'Values-based matching product website built around clear onboarding and trust.',
    accent: '#a855f7',
    href: byName.blynQe?.href || 'https://blynqe.online',
    cover: small('/img/blynqe/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/blynqe/home-hero.jpg' },
      { label: 'Values matching', raw: '/img/blynqe/home-section-1.jpg' },
      { label: 'Profile discovery', raw: '/img/blynqe/home-section-2.jpg' },
      { label: 'Compatibility flow', raw: '/img/blynqe/home-section-3.jpg' },
      { label: 'Launch CTA', raw: '/img/blynqe/home-section-4.jpg' },
    ],
  },
  {
    id: 'billafrique',
    title: byName.BillAfrique?.name || 'BillAfrique',
    sector: 'Bill payments platform',
    summary: 'Nigerian utility & bill-payment platform designed for fast, transparent checkout.',
    accent: '#2f8f5b',
    href: byName.BillAfrique?.href || 'https://billafrique.com',
    cover: small('/img/billafrique/home-hero.jpg'),
    sections: [
      { label: 'Hero', raw: '/img/billafrique/home-hero.jpg' },
      { label: 'Bills overview', raw: '/img/billafrique/home-section-1.jpg' },
      { label: 'Utility payments', raw: '/img/billafrique/home-section-2.jpg' },
      { label: 'Instant receipts', raw: '/img/billafrique/home-section-3.jpg' },
      { label: 'Merchant & CTA', raw: '/img/billafrique/home-section-4.jpg' },
    ],
  },
].map((item) => ({
  ...item,
  sections: item.sections.map((s) => ({
    label: s.label,
    image: full(s.raw),
  })),
})).sort((a, b) => {
  const order = ['darafort', 'moderates-textile', 'pango', 'bannerbear', 'dremcell', 'zuwa', 'darafort-climate', 'nemvol', 'brdgr', 'blynqe', 'billafrique']
  const rank = (id) => {
    const i = order.indexOf(id)
    return i === -1 ? order.length : i
  }
  return rank(a.id) - rank(b.id)
})
