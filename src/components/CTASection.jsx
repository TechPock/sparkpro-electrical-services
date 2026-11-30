import Button from './Button'
import Reveal from './Reveal'
import { Phone, Zap } from 'lucide-react'
import { site } from '../data/site'

export default function CTASection({
  title = 'Ready to talk about your electrical work?',
  description = 'Send a few details about your property and the work you have in mind. You will get a clear, written response — no pressure, no jargon.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact',
  showPhone = true,
}) {
  return (
    <section className="section pt-0">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
            <div
              className="aurora-blob absolute -left-10 -top-16 h-64 w-64 rounded-full bg-electric-500/40 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="aurora-blob absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-spark-400/20 blur-3xl"
              style={{ animationDelay: '-8s' }}
              aria-hidden="true"
            />
            <Zap
              className="animate-float pointer-events-none absolute right-8 top-8 h-16 w-16 text-spark-400/20"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-spark-300">
                <span className="h-1.5 w-1.5 rounded-full bg-spark-400" />
                Get started
              </span>
              <h2 className="mt-5 text-display-sm text-white sm:text-[2.6rem]">{title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/70">{description}</p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Button
                  to={primaryTo}
                  variant="accent"
                  size="lg"
                  withArrow
                  className="h-14 w-full justify-center px-6 sm:w-[15.5rem]"
                >
                  {primaryLabel}
                </Button>
                {showPhone && (
                  <Button
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    variant="ghostLight"
                    size="lg"
                    className="h-14 w-full justify-center px-6 sm:w-[15.5rem]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{site.phone}</span>
                  </Button>
                )}
              </div>
              <p className="mt-6 text-[0.72rem] text-white/40">
                Illustrative contact details — concept project prototype.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
