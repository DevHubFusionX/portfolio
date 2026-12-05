import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { seoPages, notFoundSeo, headTags, abs } from './src/lib/seo.js'

const HEAD = /<!--seo:head-->[\s\S]*?<!--\/seo:head-->/
const BODY = '<!--seo:body-->'

// Plain-HTML summary of a page, shown only when JavaScript is off (and read by simple crawlers)
function noscript(page, pages) {
  const links = pages.map((p) => `<li><a href="${p.path}">${p.title.split(' — ')[0]}</a></li>`).join('')
  return `<noscript><main style="max-width:680px;margin:6rem auto;padding:0 20px;font-family:system-ui,sans-serif"><h1>${page.title}</h1><p>${page.description}</p><ul>${links}</ul></main></noscript>`
}

function render(html, page, pages) {
  return html
    .replace(HEAD, `<!--seo:head-->\n    ${headTags(page)}\n    <!--/seo:head-->`)
    .replace(BODY, noscript(page, pages))
}

/**
 * SEO at build time: one HTML file per page with its own title, description,
 * social preview and structured data, plus sitemap.xml, robots.txt and 404.html.
 */
function seo() {
  let outDir = 'dist'
  return {
    name: 'portfolio-seo',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir) },
    // Dev server: right tags for whichever page is opened
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (ctx.bundle) return html // build output is written per page below
        const pages = seoPages()
        const path = (ctx.originalUrl || '/').split('?')[0].replace(/\/+$/, '') || '/'
        return render(html, pages.find((p) => p.path === path) || notFoundSeo, pages)
      },
    },
    writeBundle() {
      const pages = seoPages()
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const page of pages) {
        const file = page.path === '/' ? join(outDir, 'index.html') : join(outDir, page.path, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, render(shell, page, pages))
      }
      writeFileSync(join(outDir, '404.html'), render(shell, notFoundSeo, pages))

      const today = new Date().toISOString().slice(0, 10)
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
          .join('\n')}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
