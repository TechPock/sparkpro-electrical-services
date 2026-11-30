import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className = '',
  children,
}) {
  const isCenter = align === 'center'
  const isDark = tone === 'dark'

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={
              isDark
                ? 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-spark-300'
                : 'eyebrow'
            }
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-spark-400' : 'bg-electric-500'}`} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={`mt-5 text-display-sm sm:text-[2.75rem] ${
            isDark ? 'text-white' : 'text-navy-800'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={140}>
          <p className={`mt-4 text-[1.02rem] leading-relaxed ${isDark ? 'text-white/70' : 'text-charcoal/70'}`}>
            {description}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  )
}
