/**
 * Builds public/resume.pdf from the resume in src/data/site.js,
 * so the "Download PDF" file always matches the resume modal.
 *
 *   npm run resume
 *
 * Uses the Chrome (or Edge) already installed on this computer, in headless mode.
 * Set CHROME_PATH if it lives somewhere unusual.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, writeFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { site, projects } = await import(pathToFileURL(join(root, 'src/data/site.js')).href)
const r = site.resume

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
// Live site for a resume entry: the project's own link, or https://<domain>
const liveUrl = (job) => projects.find((p) => p.company === job.company)?.href || (job.domain ? `https://${job.domain}` : null)
const domain = site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(site.name)} — Resume</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;600;700&display=block" rel="stylesheet">
<style>
  @page { size: A4; margin: 13mm 16mm 12mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.55 'Open Sans', Arial, sans-serif; color: #2b2b2e; }
  a { color: #1f63c4; text-decoration: none; }
  .serif { font-family: 'Merriweather', Georgia, serif; }
  h1 { margin: 0; font: 700 22pt/1.1 'Merriweather', Georgia, serif; color: #000; letter-spacing: -.01em; }
  .headline { margin: 5pt 0 0; font-size: 10.5pt; color: #3a3a3e; }
  .contact { margin: 6pt 0 0; font-size: 9.3pt; line-height: 1.65; color: #55555a; }
  hr { border: 0; border-top: 1px solid #dcdcdf; margin: 9pt 0; }
  .summary { margin: 0; font-size: 9.8pt; line-height: 1.55; }
  h2 { margin: 12pt 0 0; break-after: avoid; font: 700 8.5pt/1 'Open Sans', Arial, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #1f73c4; }
  .job { margin-top: 7pt; break-inside: avoid; }
  .job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16pt; }
  .job-title { margin: 0; font: 10.5pt/1.4 'Merriweather', Georgia, serif; color: #000; }
  .job-title .dom { color: #1f63c4; }
  a.proj { color: inherit; }
  .dates { font-size: 9pt; color: #55555a; white-space: nowrap; }
  .meta { margin: 2pt 0 0; font-size: 8.8pt; line-height: 1.5; color: #707075; }
  ul { margin: 3pt 0 0; padding-left: 15pt; }
  li { margin-top: 1pt; font-size: 9.4pt; line-height: 1.5; }
  li::marker { color: #9a9aa0; }
  .line { margin: 4pt 0 0; font-size: 9.4pt; line-height: 1.5; break-inside: avoid; }
  .line strong { font-weight: 600; color: #000; }
</style></head>
<body>
  <h1>${esc(site.name)}</h1>
  <p class="headline">${esc(r.headline)}</p>
  <p class="contact">
    <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>${site.phone ? ` · ${esc(site.phone)}` : ''}<br>
    <a href="${esc(site.url)}">${esc(domain)}</a>${r.linkedin ? ` · <a href="${esc(r.linkedin.href)}">${esc(r.linkedin.label)}</a>` : ''} · ${esc(site.location)}
  </p>
  <hr>
  <p class="summary">${esc(r.summary)}</p>

  <h2>Experience</h2>
  ${r.experience.map((job) => `
  <div class="job">
    <div class="job-head">
      <p class="job-title">${liveUrl(job) ? `<a class="proj" href="${esc(liveUrl(job))}"><strong>${esc(job.company)}</strong>${job.domain ? `<span class="dom"> (${esc(job.domain)})</span>` : ''}</a>` : `<strong>${esc(job.company)}</strong>`}, <em>${esc(job.role)}</em></p>
      <span class="dates">${esc(job.dates)}</span>
    </div>
    ${job.meta ? `<p class="meta">${esc(job.meta)}</p>` : ''}
    <ul>${job.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>`).join('')}

  ${r.mentoring ? `<h2>Mentoring</h2><p class="line">${esc(r.mentoring)}</p>` : ''}

  <h2>Skills</h2>
  ${r.skills.map((s) => `<p class="line"><strong>${esc(s.label)}:</strong> ${esc(s.text)}</p>`).join('')}

  <h2>Languages</h2>
  <p class="line">${esc(r.languages)}</p>
</body></html>`

// Find a Chromium browser
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)
const chrome = candidates.find((p) => existsSync(p))
if (!chrome) {
  console.error('Could not find Chrome or Edge. Set CHROME_PATH to its location and run again.')
  process.exit(1)
}

const tmp = mkdtempSync(join(tmpdir(), 'resume-'))
const htmlFile = join(tmp, 'resume.html')
const out = join(root, 'public', site.resumeUrl.replace(/^\//, ''))
writeFileSync(htmlFile, html)

try {
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=8000', // give the web fonts time to load
    `--print-to-pdf=${out}`,
    pathToFileURL(htmlFile).href,
  ], { stdio: 'pipe' })
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

console.log(`Saved ${out} (${Math.round(statSync(out).size / 1024)} KB)`)
