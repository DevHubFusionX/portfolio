/**
 * Makes fast, small copies of every image the site uses.
 *
 *   npm run images
 *
 * For each /img/... path mentioned in src/, writes next to the original:
 *   name.webp      full size (screenshots are capped at 1440px wide)
 *   name-720.webp  half size, for phones and small cards
 * and records the sizes in src/data/images.json, which <img> tags read
 * through imgProps() in src/lib/img.js. The originals stay untouched
 * (case-study JPGs are still used as link-preview images).
 *
 * Run it again after adding or replacing a screenshot.
 */
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')

// Every /img/... path the source code mentions
const files = []
const walk = (dir) => readdirSync(dir).forEach((f) => {
  const p = join(dir, f)
  statSync(p).isDirectory() ? walk(p) : /\.(jsx?|mjs)$/.test(f) && files.push(p)
})
walk(join(root, 'src'))
const paths = new Set()
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/\/img\/[\w./-]+\.(?:jpe?g|png|webp)/g)) paths.add(m[0])

const MAX = 1440
const SMALL = 720
const manifest = {}

for (const path of [...paths].sort()) {
  const src = join(pub, path)
  if (!existsSync(src)) continue
  const base = path.replace(/\.(jpe?g|png|webp)$/, '')
  const isWebp = path.endsWith('.webp')
  const meta = await sharp(src).metadata()
  const width = Math.min(meta.width, MAX)
  const height = Math.round((meta.height * width) / meta.width)

  // Full size (an existing .webp original is kept as it is)
  const full = isWebp ? path : `${base}.webp`
  if (!isWebp) await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(join(pub, full))

  // Half size
  const small = `${base}-${SMALL}.webp`
  if (width > SMALL) await sharp(src).resize({ width: SMALL }).webp({ quality: 76, effort: 6 }).toFile(join(pub, small))

  manifest[path] = { src: full, width, height, ...(width > SMALL ? { small, smallWidth: SMALL } : {}) }
  const kb = (p) => Math.round(statSync(join(pub, p)).size / 1024)
  console.log(`${path}  ${kb(path)} KB → ${kb(full)} KB${width > SMALL ? ` / ${kb(small)} KB` : ''}`)
}

writeFileSync(join(root, 'src/data/images.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`\n${Object.keys(manifest).length} images → src/data/images.json`)
