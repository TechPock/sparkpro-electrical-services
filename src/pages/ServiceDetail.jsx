import { useParams, Link, Navigate } from 'react-router-dom'
import { CheckCircle2, ArrowRight, ArrowUpRight, Sparkles, ClipboardList } from 'lucide-react'

import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'
import ResponsiveImage from '../components/ResponsiveImage'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import Button from '../components/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { services, getServiceBySlug } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  useDocumentMeta({
    title: service?.meta.title ?? 'Service not found | SparkPro Electrical Services',
    description: service?.meta.description,
    image: service?.image,
  })

  if (!service) {
    return <Navigate to="/404" replace />
  }

  const IconComponent = service.icon
  const related = service.related
    .map((relatedSlug) => services.find((item) => item.slug === relatedSlug))
    .filter(Boolean)

  return (
    <>
      <PageHero
        eyebrow={service.tagline}
        title={service.title}
        description={service.short}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <Button to="/contact" variant="accent" withArrow>
          Request a Quote
        </Button>
        <Button href="#service-faqs" variant="ghostLight">
          Common questions
        </Button>
      </PageHero>

      {/* Overview */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Reveal>
                <span className="eyebrow">
                  <IconComponent className="h-3.5 w-3.5" aria-hidden="true" />
                  Service overview
                </span>
                <h2 className="mt-5 text-display-sm">{service.tagline}</h2>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-charcoal/75">{service.intro}</p>
                <div className="mt-5 space-y-4 text-[0.94rem] leading-relaxed text-charcoal/65">
                  {service.overview.map((paragraph, paragraphIndex) => (
                    <p key={`intro-${paragraphIndex}`}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="sticky top-28 space-y-6">
                <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-card">
                  <ResponsiveImage
                    name={service.image.replace('/images/', '').replace('.jpg', '')}
                    alt={service.imageAlt}
                    sizes="(min-width: 1024px) 360px, 92vw"
                    className="h-56 w-full object-cover"
                  />
                  <div className="bg-white p-5">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-electric-600">
                      Key benefits
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-[0.85rem] leading-snug text-charcoal/70">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" aria-hidden="true" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-navy-900 p-6 text-white">
                  <Sparkles className="h-6 w-6 text-spark-400" aria-hidden="true" />
                  <p className="mt-3 text-[0.95rem] font-bold">Need this service?</p>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-white/60">
                    Send a short description of the job and we will come back with clear next steps.
                  </p>
                  <Button to="/contact" variant="accent" size="md" withArrow className="mt-4 w-full">
                    Request a Quote
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Common situations */}
      <section className="section bg-smoke">
        <div className="container-page">
          <SectionHeading
            eyebrow="Common situations"
            title="When customers usually ask for this"
            description="If your situation looks similar, that is a good sign this is the right service to enquire about."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {service.situations.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="group flex h-full gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-electric/30 hover:shadow-card">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-electric-50 text-[0.78rem] font-extrabold text-electric-600 transition-colors group-hover:bg-electric-500 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[0.96rem] font-bold text-navy-800">{item.title}</p>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-charcoal/65">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="How this service works"
            title="The process, step by step"
            description="What to expect from the first conversation through to the finished work."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="relative h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <span className="absolute right-5 top-5 text-[1.5rem] font-extrabold leading-none text-navy-100">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ClipboardList className="h-6 w-6 text-electric-500" aria-hidden="true" />
                  <p className="mt-4 text-[0.96rem] font-bold text-navy-800">{step.title}</p>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-charcoal/65">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="service-faqs" className="section bg-smoke">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Questions"
              title={`${service.title} FAQs`}
              description="Answers to the questions that come up most often for this service."
            />
            <Reveal>
              <FAQAccordion items={service.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Related services" title="You may also need" />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {related.map((item, index) => {
              const RelatedIcon = item.icon
              return (
                <Reveal key={item.slug} delay={index * 80}>
                  <Link
                    to={`/services/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/30 hover:shadow-card"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-spark-400 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-white">
                      <RelatedIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-[0.98rem] font-bold text-navy-800 group-hover:text-electric-600">
                      {item.title}
                    </p>
                    <p className="mt-1.5 flex-1 text-[0.85rem] leading-relaxed text-charcoal/65">{item.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-electric-600">
                      View service
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-smoke p-5">
              <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: service.title }]} />
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[0.85rem] font-bold text-electric-600 transition-colors hover:text-electric-700"
              >
                <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
                All services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title={`Ready to arrange ${service.title.toLowerCase()}?`}
        description="Share a few details about the property and the work needed. You will get a written response with next steps."
      />
    </>
  )
}
