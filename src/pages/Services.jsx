import { CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import ServiceGrid from '../components/ServiceGrid'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import Button from '../components/Button'
import Icon from '../components/Icon'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { services } from '../data/services'
import { processSteps, generalFaqs } from '../data/site'

export default function Services() {
  useDocumentMeta({
    title: 'Electrical Services in Manchester | SparkPro Electrical Services',
    description:
      'Explore six electrical services: installation, repairs, lighting, fuse board upgrades, inspection and testing, and emergency support. Concept project prototype by TechPock.',
    image: '/images/service-installation.jpg',
  })

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Electrical work for homes, landlords and small businesses"
        description="Six focused services covering the electrical work customers ask for most often — from a single socket to a full inspection report."
        breadcrumbs={[{ label: 'Services' }]}
      >
        <Button to="/contact" variant="accent" withArrow>
          Request a Quote
        </Button>
        <Button href="#faqs" variant="ghostLight">
          Read the FAQs
        </Button>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Service overview"
            title="Choose the service that fits your job"
            description="Each service has its own page with common situations, benefits, the process and relevant questions."
          />
          <div className="mt-12">
            <ServiceGrid services={services} />
          </div>
        </div>
      </section>

      {/* Service process */}
      <section className="section bg-smoke">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <SectionHeading
              eyebrow="The process"
              title="How a job moves from enquiry to handover"
              description="Every service follows the same four-stage route, so you always know what happens next."
            />
            <div className="relative">
              <div
                className="absolute bottom-4 left-[1.4rem] top-4 w-[2px] bg-gradient-to-b from-electric-500 via-electric-300 to-spark-300"
                aria-hidden="true"
              />
              <ol className="space-y-5">
                {processSteps.map((step, index) => (
                  <Reveal key={step.step} delay={index * 80}>
                    <li className="relative flex gap-5">
                      <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-smoke bg-white text-navy-800 shadow-soft">
                        <Icon name={step.icon} className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
                      </span>
                      <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                        <div className="flex items-center gap-2">
                          <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-electric-600">
                            Step {step.step}
                          </span>
                        </div>
                        <p className="mt-1 text-[0.98rem] font-bold text-navy-800">{step.title}</p>
                        <p className="mt-1 text-[0.87rem] leading-relaxed text-charcoal/65">{step.text}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* What is included */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 rounded-[2rem] border border-navy-100 bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="eyebrow">Every job</span>
              <h2 className="mt-5 text-display-sm">Included as standard</h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-charcoal/70">
                These points apply across all six services. They are the baseline expectations for a professional
                electrical visit, written into the brand's service standards.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                'Written quote before work begins',
                'Safe isolation and correct protection',
                'Circuit testing before handover',
                'Dust protection and a full clear-up',
                'Plain-English explanation of the work',
                'Illustrative contact details for this prototype',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.9rem] text-charcoal/75">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-electric-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section bg-smoke">
        <div className="container-page">
          <SectionHeading
            eyebrow="Frequently asked"
            title="Questions customers ask before booking"
            description="A few of the most common questions about electrical work. Every service page has its own specific FAQs too."
            align="center"
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <Reveal>
              <FAQAccordion items={generalFaqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <CTASection
          title="Not sure which service you need?"
          description="Describe the problem in your own words through the enquiry form. We will point you to the right service and explain the next step."
          primaryLabel="Request a Quote"
        />
      </section>
    </>
  )
}
