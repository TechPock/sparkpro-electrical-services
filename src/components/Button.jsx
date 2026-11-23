import { Link } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'

const base =
  'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold leading-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70'

const sizes = {
  sm: 'px-4 py-2 text-[0.82rem]',
  md: 'px-5 py-3 text-[0.9rem]',
  lg: 'px-7 py-3.5 text-[0.95rem]',
}

const variants = {
  primary:
    'bg-electric-500 text-white shadow-glow hover:-translate-y-0.5 hover:bg-electric-600 hover:shadow-glow focus-visible:ring-electric-500',
  accent:
    'bg-spark-400 text-navy-900 shadow-spark hover:-translate-y-0.5 hover:bg-spark-300 focus-visible:ring-spark-400',
  outline:
    'border border-navy-200 bg-white text-navy-800 hover:-translate-y-0.5 hover:border-electric-500 hover:text-electric-600 hover:shadow-soft focus-visible:ring-navy-800',
  ghostLight:
    'border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 focus-visible:ring-white',
  link: 'text-electric-600 hover:text-electric-700 px-0 py-0',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {/* inline-flex keeps an icon and its label on one baseline row */}
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
      {withArrow && !loading && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )

  // Links never receive `type` or `disabled` — those are button-only attributes.
  const isDisabled = loading || disabled
  const ariaDisabled = isDisabled ? { 'aria-disabled': true } : {}

  if (to) {
    return (
      <Link to={to} className={classes} aria-busy={loading || undefined} {...ariaDisabled} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-busy={loading || undefined} {...ariaDisabled} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={isDisabled} aria-busy={loading || undefined} {...props}>
      {content}
    </button>
  )
}
