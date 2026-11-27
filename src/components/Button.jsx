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
 * Props that must never be overridable by the caller.
 *
 * `{...props}` used to be spread after the computed values, so a caller could
 * silently re-enable a disabled button (`disabled={false}`) or wipe the
 * component's own classes (`className="..."`). These are stripped out before
 * the spread so the component always owns its accessibility state.
 */
const RESERVED = [
  'disabled',
  'aria-disabled',
  'aria-busy',
  'className',
  'onClick',
  'href',
  'to',
  'target',
]

function splitProps(props) {
  const rest = {}
  for (const key of Object.keys(props)) {
    if (!RESERVED.includes(key)) rest[key] = props[key]
  }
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
  const forwarded = splitProps(props)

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

  // Links cannot be `disabled`, so a disabled link has to be made non
  // interactive by hand: it loses its href (no click-through, no hover URL in
  // the status bar), is taken out of the tab order and swallows activation.
  if (to || href) {
    const blockActivation = (event) => {
      if (isDisabled) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      onClick?.(event)
    }

    const shared = {
      ...forwarded,
      role: 'link',
      'aria-disabled': isDisabled || undefined,
      'aria-busy': loading || undefined,
      tabIndex: isDisabled ? -1 : forwarded.tabIndex,
      onClick: blockActivation,
      onKeyDown: (event) => {
        if (isDisabled && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          event.stopPropagation()
        }
      },
    }

    if (to) {
      return (
        <Link
          {...shared}
          to={isDisabled ? undefined : to}
          className={`${classes}${isDisabled ? ' cursor-not-allowed' : ''}`}
        >
          {content}
        </Link>
      )
    }

    return (
      <a
        {...shared}
        href={isDisabled ? undefined : href}
        className={`${classes}${isDisabled ? ' cursor-not-allowed' : ''}`}
      >
        {content}
      </a>
    )
  }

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
