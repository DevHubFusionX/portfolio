import { useInView } from '../hooks/useInView'

// Wrapper that adds the `in` class when scrolled into view.
// Children with `.reveal`, `.eyebrow-line`, `.mask-line` animate in.
export default function InView({ as: Tag = 'section', className = '', threshold, children, ...rest }) {
  const [ref, inView] = useInView({ threshold })
  return (
    <Tag ref={ref} className={`${className} ${inView ? 'in' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
