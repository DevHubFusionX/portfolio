import { Link } from 'react-router-dom'

const base =
  'group inline-flex items-center gap-[.7ch] rounded-full border px-6 py-4 font-mono text-[.74rem] uppercase tracking-[.08em] no-underline transition-colors duration-[450ms] ease-settle'

const variants = {
  primary: 'border-transparent bg-ink text-paper hover:bg-rose',
  ghost: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
}

const arrowMove = {
  '→': 'group-hover:translate-x-1',
  '↗': 'group-hover:translate-x-[3px] group-hover:-translate-y-[3px]',
  '↓': 'group-hover:translate-y-[3px]',
}

// Internal paths ("/about") use the router; hashes and external URLs use <a>.
export default function Button({ to, variant = 'primary', arrow = '→', children, className = '', ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && (
        <span className={`inline-block transition-transform duration-[420ms] ease-settle ${arrowMove[arrow] ?? ''}`}>
          {arrow}
        </span>
      )}
    </>
  )
  const isInternal = to?.startsWith('/') && !to.includes('#') && !to.endsWith('.pdf')
  if (isInternal) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  const external = /^https?:/.test(to ?? '')
  return (
    <a href={to} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {inner}
    </a>
  )
}
