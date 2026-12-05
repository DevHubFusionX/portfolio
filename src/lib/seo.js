/**
 * SEO for every page: title, description, social preview and structured data.
 *
 * Used twice:
 *  - at build time (vite.config.js) to write a real HTML file per page, so search
 *    engines and link previews (WhatsApp, X, LinkedIn) see the right tags without JavaScript;
 *  - in the browser (useSeo) to keep the tab title and tags right while navigating.
 */
import { site, projects, websites } from '../data/site.js'

export const origin = site.url.replace(/\/$/, '')
export const abs = (path) => (/^https?:/.test(path) ? path : origin + path)

const ogImage = '/og.jpg' // 1200×630 share image

// Trim to a search-snippet length on a word boundary
function clip(text, max = 158) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…'
}

const sameAs = site.socials.map((s) => s.href).filter((h) => !h.includes('wa.me'))

const person = {
  '@type': 'Person',
  '@id': `${origin}/#person`,
  name: site.name,
  url: origin + '/',
  image: abs(site.photo || ogImage),
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  worksFor: { '@type': 'Organization', name: 'Nemvol', url: 'https://www.nemvol.com' },
  knowsAbout: ['Product design', 'UX design', 'UI design', 'Web development', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Design systems'],
  sameAs,
}

const website = {
  '@type': 'WebSite',
  '@id': `${origin}/#website`,
  url: origin + '/',
  name: site.name,
  publisher: { '@id': `${origin}/#person` },
  inLanguage: 'en',
}

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
})

const projectNames = projects.map((p) => p.company)
const listNames = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0])

/** Every page the build should write, with its SEO. */
export function seoPages() {
  const pages = [
    {
      path: '/',
      title: `${site.name} — Designer & Full-Stack Developer`,
      description: clip(`Product designer and full-stack developer in Lagos, working worldwide. I design and build fast, clear websites and web apps. Case studies: ${listNames(projectNames)}.`),
      social: 'Designer and full-stack developer in Lagos. Fast, clear websites and web apps. See the case studies →',
      image: ogImage,
      type: 'profile',
      jsonld: [website, person],
      priority: '1.0',
    },
    {
      path: '/about',
      title: `About ${site.name} — Designer & Developer`,
      description: clip(`${site.about.lead} ${site.resume.summary}`),
      social: 'Designer and full-stack developer with 5+ years and 20+ projects shipped. Based in Lagos, working worldwide.',
      image: ogImage,
      type: 'profile',
      jsonld: [
        { '@type': 'ProfilePage', url: abs('/about'), name: `About ${site.name}`, mainEntity: { '@id': `${origin}/#person` } },
        person,
        crumbs([['Home', '/'], ['About', '/about']]),
      ],
      priority: '0.8',
    },
    {
      path: '/projects',
      title: `Projects and case studies — ${site.name}`,
      description: clip(`Case studies and websites designed and built by ${site.name}: ${listNames(projectNames)}, plus live sites like ${listNames(websites.map((w) => w.name).filter((n) => !projectNames.includes(n)))}.`),
      social: clip(`Case studies for ${listNames(projectNames)}, plus live sites like ${listNames(websites.map((w) => w.name).filter((n) => !projectNames.includes(n)))}.`, 125),
      image: ogImage,
      type: 'website',
      jsonld: [
        {
          '@type': 'CollectionPage',
          url: abs('/projects'),
          name: `Projects by ${site.name}`,
          hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: `${p.company}: ${p.title}`, url: abs(`/projects/${p.slug}`) })),
        },
        crumbs([['Home', '/'], ['Projects', '/projects']]),
      ],
      priority: '0.8',
    },
    {
      path: '/contact',
      title: `Work with ${site.name} — Start a project`,
      description: clip(`Hire ${site.name} to design and build your website or web app. Send a project brief, see how the process works and get answers on cost and timelines.`),
      social: 'Send a project brief and get a clear plan and quote. Websites and web apps, Lagos and worldwide.',
      image: ogImage,
      type: 'website',
      jsonld: [
        {
          '@type': 'ContactPage',
          url: abs('/contact'),
          name: `Work with ${site.name}`,
          about: { '@id': `${origin}/#person` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: site.contact.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        crumbs([['Home', '/'], ['Work with me', '/contact']]),
      ],
      priority: '0.9',
    },
    ...projects.map((p) => ({
      path: `/projects/${p.slug}`,
      title: `${p.company} case study — ${site.name}`,
      description: clip(p.summary),
      social: clip(`${p.title}. A case study by ${site.name}.`, 125),
      image: p.image || ogImage,
      type: 'article',
      jsonld: [
        {
          '@type': 'CreativeWork',
          '@id': abs(`/projects/${p.slug}`) + '#work',
          url: abs(`/projects/${p.slug}`),
          name: `${p.company}: ${p.title}`,
          headline: p.title,
          description: p.summary,
          image: abs(p.image || ogImage),
          dateCreated: /\d{4}/.exec(p.years)?.[0],
          genre: p.sector,
          author: { '@id': `${origin}/#person` },
          ...(p.href ? { sameAs: p.href } : {}),
        },
        crumbs([['Home', '/'], ['Projects', '/projects'], [p.company, `/projects/${p.slug}`]]),
      ],
      priority: '0.7',
    })),
  ]
  return pages
}

export const notFoundSeo = {
  path: '/404',
  title: `Page not found — ${site.name}`,
  description: `This page doesn’t exist. See the work and case studies of ${site.name}, product designer and full-stack developer.`,
  image: ogImage,
  type: 'website',
  noindex: true,
}

/** SEO for a URL path (used in the browser). */
export function seoFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return seoPages().find((p) => p.path === path) || notFoundSeo
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The <head> tags for a page, as HTML. */
export function headTags(page) {
  const url = page.noindex ? null : abs(page.path === '/' ? '/' : page.path)
  const img = abs(page.image)
  const social = page.social || clip(page.description, 125) // link previews show ~125 characters
  const x = site.socials.find((s) => s.label === 'X')?.href.split('/').pop()
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    page.noindex ? `<meta name="robots" content="noindex, follow" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    url && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(social)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:alt" content="${esc(page.title)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    x && `<meta name="twitter:site" content="@${x}" />`,
    x && `<meta name="twitter:creator" content="@${x}" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(social)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    page.jsonld && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.jsonld }).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}
