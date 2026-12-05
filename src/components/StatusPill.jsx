export default function StatusPill({ children, className = '', ...rest }) {
  return (
    <span className={`inline-flex items-center gap-[9px] whitespace-nowrap text-[15px] font-medium leading-tight ${className}`} {...rest}>
      <i className="h-[7px] w-[7px] flex-none rounded-full bg-live shadow-[0_0_0_4px_rgba(47,143,91,.14)]" />
      {children}
    </span>
  )
}
