import Icon from './Icon'

export default function FeatureCard({ icon, title, text, tone = 'light', index }) {
  const isDark = tone === 'dark'

  return (
    <div
      className={
        isDark
          ? 'group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-spark-400/40 hover:bg-white/[0.07]'
          : 'card card-hover group h-full p-6'
      }
    >
      <span
        className={
          isDark
            ? 'inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/30 to-spark-400/20 text-spark-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105'
            : 'inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric-50 text-electric-600 ring-1 ring-electric/10 transition-all duration-300 group-hover:bg-electric-500 group-hover:text-white'
        }
      >
        <Icon name={icon} className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" />
      </span>
      {index !== undefined && (
        <span className="mt-4 block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-spark-500">
          {String(index).padStart(2, '0')}
        </span>
      )}
      <h3
        className={`mt-2 text-[1.05rem] font-bold ${
          isDark ? 'text-white' : 'text-navy-800'
        }`}
      >
        {title}
      </h3>
      <p className={`mt-2 text-[0.9rem] leading-relaxed ${isDark ? 'text-white/65' : 'text-charcoal/65'}`}>
        {text}
      </p>
    </div>
  )
}
