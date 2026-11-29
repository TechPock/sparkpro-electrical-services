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

/**
 * Props the component owns. They must never be overridden by a caller, because
 * doing so can re-enable a disabled control or strip its accessibility state.
 * Everything else (id, title, data-*, aria-label, form attributes, …) is
 * forwarded to the underlying element as usual.
 */
const RESERVED = [
  'disabled',
  'aria-disabled',
  'aria-busy',
  'className',
  'onClick',
  'to',
  'href',
  'target',
  'role',
  'tabIndex',
  // React Router navigation props: a disabled link must not be able to navigate
  // through a caller-supplied `navigate`/`replace` either.
  'navigate',
  'replace',
  'state',
  'reloadDocument',
]

function forwardableProps(props) {
  const rest = {}
  Object.keys(props).forEach((key) => {
    if (!RESERVED.includes(key)) rest[key] = props[key]
  })
  return rest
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
  onClick,
  ...props
}) {
  const isDisabled = Boolean(loading || disabled)
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim()
  const forwarded = forwardableProps(props)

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

  /* ---------------------------------------------------------------- links */

  if (to || href) {
    // A disabled or loading link has to be made inert by hand: an <a> has no
    // `disabled` attribute, so the destination is removed entirely and the
    // element is taken out of the tab order. Without an `href`/`to` there is no
    // navigation to block in the first place — no mouse, keyboard or
    // programmatic activation can reach a new route, and a caller `onClick`
    // only ever fires when the control is interactive.
    if (isDisabled) {
      const inertProps = {
        ...forwarded,
        role: 'link',
        'aria-disabled': 'true',
        'aria-busy': loading || undefined,
        tabIndex: -1,
        className: `${classes} cursor-not-allowed`,
        onClick: (event) => {
          event.preventDefault()
          event.stopPropagation()
        },
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            event.stopPropagation()
          }
        },
      }

      // A disabled control is rendered as a bare <a> with no destination —
      // never as a react-router <Link>. `<Link to={undefined}>` still emits
      // `href` to the current route, which would leave a working link behind.
      return <a {...inertProps}>{content}</a>
    }

    const interactiveProps = {
      ...forwarded,
      className: classes,
      onClick,
    }

    return href ? (
      <a {...interactiveProps} href={href}>
        {content}
      </a>
    ) : (
      <Link {...interactiveProps} to={to}>
        {content}
      </Link>
    )
  }

  /* -------------------------------------------------------------- buttons */

  return (
    <button
      {...forwarded}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      onClick={isDisabled ? undefined : onClick}
    >
      {content}
    </button>
  )
}
