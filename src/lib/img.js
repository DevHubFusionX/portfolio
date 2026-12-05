import images from '../data/images.json'

/**
 * Props for an <img>: the small WebP copy, a srcset so phones get the half-size
 * file, and width/height so the page doesn't jump while it loads.
 * Falls back to the plain path if `npm run images` hasn't processed it yet.
 *
 *   <img {...imgProps(project.image, '(min-width: 768px) 50vw, 100vw')} alt="…" />
 */
export function imgProps(path, sizes = '100vw') {
  const im = path && images[path]
  if (!im) return { src: path }
  return {
    src: im.src,
    width: im.width,
    height: im.height,
    ...(im.small ? { srcSet: `${im.small} ${im.smallWidth}w, ${im.src} ${im.width}w`, sizes } : {}),
  }
}
