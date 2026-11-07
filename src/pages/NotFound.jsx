import { Link } from 'react-router-dom'
import { Home, Zap, Search } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { services } from '../data/services'

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found (404) | SparkPro Electrical Services',
    description:
      'The page you were looking for could not be found. Return to the SparkPro Electrical Services homepage or browse the services.',
    noindex: true,
  })

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-900 py-20 text-white">
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
      <div
        className="aurora-blob absolute -left-24 top-0 h-80 w-80 rounded-full bg-electric-600/30 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-spark-400/15 blur-[110px]"
        style={{ animationDelay: '-5s' }}
        aria-hidden="true"
      />

      <div className="container-page relative text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-spark-300">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Error 404
          </span>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 text-[5.5rem] font-extrabold leading-none tracking-tighter text-white/10 sm:text-[8rem]">
            404
          </p>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="-mt-6 text-display-sm text-white sm:text-display">Page not found</h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-5 max-w-lg text-[0.98rem] leading-relaxed text-white/65">
            The page you were looking for does not exist or has moved. Check the address, or head back to a page
            that does exist.
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/" variant="accent" size="lg">
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to homepage
            </Button>
            <Button to="/services" variant="ghostLight" size="lg">
              <Search className="h-4 w-4" aria-hidden="true" />
              Browse services
            </Button>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-spark-300">
              Popular pages
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {services.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[0.85rem] text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
