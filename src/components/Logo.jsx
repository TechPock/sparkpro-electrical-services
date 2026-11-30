import { Link } from 'react-router-dom'

/**
 * SparkPro brand lockup.
 * variant="light" -> for dark backgrounds (white wordmark)
 * variant="dark"  -> for light backgrounds (navy wordmark)
 */
export function LogoMark({ className = 'h-10 w-10', rounded = 'rounded-[13px]' }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${rounded} bg-navy-800 shadow-soft ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-electric-500/40 via-transparent to-spark-400/25" />
      <svg viewBox="0 0 40 40" className="relative h-[62%] w-[62%]" fill="none">
        <path
          d="M23.2 4.5 11.4 22.1h6.9L16.1 35.5 28.6 17.4h-7.1l1.7-12.9Z"
          fill="#FACC15"
          stroke="#FACC15"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M9 27.5h3.4M27.6 10.8h3.4" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export default function Logo({ variant = 'dark', withText = true, className = '', markClass = 'h-10 w-10' }) {
  const isLight = variant === 'light'
  return (
    <Link
      to="/"
      aria-label="SparkPro Electrical Services — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark className={`${markClass} transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105`} />
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[1.32rem] font-extrabold tracking-tight ${isLight ? 'text-white' : 'text-navy-800'}`}
          >
            Spark<span className="text-electric-500">Pro</span>
          </span>
          <span
            className={`mt-1 text-[0.56rem] font-bold uppercase tracking-[0.28em] ${
              isLight ? 'text-white/55' : 'text-navy-400'
            }`}
          >
            Electrical Services
          </span>
        </span>
      )}
    </Link>
  )
}
