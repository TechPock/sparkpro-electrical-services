import { Star, Quote } from 'lucide-react'

export default function TestimonialCard({ quote, name, meta, rating = 5 }) {
  return (
    <figure className="card card-hover relative flex h-full flex-col p-7">
      <Quote className="absolute right-6 top-6 h-8 w-8 text-electric/10" aria-hidden="true" />
      <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars (sample content)`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-spark-400 text-spark-400" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-charcoal/80">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-[0.8rem] font-bold text-spark-400">
          {name
            .split(' ')
            .map((part) => part[0])
            .join('')
            .slice(0, 2)}
        </span>
        <span>
          <span className="block text-[0.9rem] font-bold text-navy-800">{name}</span>
          <span className="block text-[0.78rem] text-charcoal/55">{meta}</span>
        </span>
      </figcaption>
    </figure>
  )
}
