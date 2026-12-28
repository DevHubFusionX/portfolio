import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import {
  seoPages,
  notFoundSeo,
  headTags,
  abs,
  renderStaticBody,
  buildLlmsTxt,
  buildLlmsFullTxt,
} from './src/lib/seo.js'

const HEAD = /<!--seo:head-->[\s\S]*?<!--\/seo:head-->/
const ROOT = '<div id="root"></div>'
const BODY = '<!--seo:body-->'
const LOADER_BLOCK = /<!-- To change the name[\s\S]*?<\/div>\s*<script>[\s\S]*?<\/script>\s*/

function render(html, page, pages) {
  let out = html
    .replace(HEAD, `<!--seo:head-->\n    ${headTags(page)}\n    <!--/seo:head-->`)
    .replace(ROOT, `<div id="root">${renderStaticBody(page, pages)}</div>`)
    .replace(BODY, '')
  // Strip the preloader completely on all non-home routes so they paint at 0ms
  if (page.path !== '/') {
    out = out.replace(LOADER_BLOCK, '')
  }
  return out
}

function buildRobotsTxt() {
  const aiBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'ClaudeBot',
    'anthropic-ai',
    'Google-Extended',
    'Applebot-Extended',
  ]
  return [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiBots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${abs('/sitemap.xml')}`,
    `# AI agent profile: ${abs('/llms.txt')}`,
    `# Full AI dossier: ${abs('/llms-full.txt')}`,
    '',
  ].join('\n')
}

/**
 * SEO + Agentic AI / GEO at build time:
 *  - one static HTML file per route with its own head tags, JSON-LD and full semantic body
 *  - sitemap.xml, AI-friendly robots.txt, llms.txt, llms-full.txt and 404.html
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
        const page = pages.find((p) => p.path === path) || notFoundSeo
        return html.replace(HEAD, `<!--seo:head-->\n    ${headTags(page)}\n    <!--/seo:head-->`)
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
      writeFileSync(join(outDir, 'robots.txt'), buildRobotsTxt())
      writeFileSync(join(outDir, 'llms.txt'), buildLlmsTxt(pages))
      writeFileSync(join(outDir, 'llms-full.txt'), buildLlmsFullTxt())
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
