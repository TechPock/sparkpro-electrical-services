import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ResponsiveImage from './ResponsiveImage'

export default function ServiceCard({ service, index = 0 }) {
  const IconComponent = service.icon

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-electric/30 hover:shadow-card"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-100">
        <ResponsiveImage
          name={service.image.replace('/images/', '').replace('.jpg', '')}
          alt={service.imageAlt}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          priority={index === 0}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 via-navy-900/5 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-electric-600 shadow-soft backdrop-blur transition-colors duration-300 group-hover:bg-spark-400 group-hover:text-navy-900">
          <IconComponent className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.15rem] font-bold text-navy-800 transition-colors group-hover:text-electric-600">
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-charcoal/65">{service.short}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-electric-600">
          Learn more
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] scale-x-0 bg-gradient-to-r from-electric-500 via-electric-400 to-spark-400 transition-transform duration-400 group-hover:scale-x-100" />
    </Link>
  )
}
