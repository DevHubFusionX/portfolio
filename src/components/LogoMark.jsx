/**
 * The "F." logo: a heavy F with a rust full stop.
 * Same drawing as public/favicon.svg and public/brand/*.
 * `className` sizes it; the letter uses currentColor so it can sit on dark or light.
 */
export default function LogoMark({ className = '', title }) {
  return (
    <svg viewBox="12 8 40 48" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path
        fill="currentColor"
        d="M18.5 13H45.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H30v5.5h12.5a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H30v10a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5v-35a1.5 1.5 0 0 1 1.5-1.5Z"
      />
      <rect x="35" y="43" width="8" height="8" rx="1.6" fill="#b0512e" />
    </svg>
  )
}
