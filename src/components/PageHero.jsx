import Breadcrumbs from './Breadcrumbs'
import Reveal from './Reveal'
import { Zap } from 'lucide-react'

/**
 * Shared dark hero for interior pages.
 */
export default function PageHero({ eyebrow, title, description, breadcrumbs, children, align = 'left' }) {
  const isCenter = align === 'center'

  return (
    <section className="relative overflow-hidden bg-navy-900 pb-16 pt-10 text-white sm:pb-20 sm:pt-12">
      {/* background layers */}
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />
      <div
        className="aurora-blob absolute -left-24 top-0 h-72 w-72 rounded-full bg-electric-600/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="aurora-blob absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-spark-400/15 blur-3xl"
        style={{ animationDelay: '-6s' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/5 to-transparent"
        aria-hidden="true"
      />
      <Zap
        className="pointer-events-none absolute -right-6 top-1/2 h-64 w-64 -translate-y-1/2 text-white/[0.035]"
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="container-page relative">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" />}
        <div className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
          {eyebrow && (
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-spark-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-spark-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-spark-400" />
                </span>
                {eyebrow}
              </span>
            </Reveal>
          )}
          <Reveal delay={90}>
            <h1 className="mt-5 text-display-sm text-white sm:text-display">{title}</h1>
          </Reveal>
          {description && (
            <Reveal delay={160}>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-white/70">{description}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={230}>
              <div className={`mt-8 flex flex-wrap items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
                {children}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
