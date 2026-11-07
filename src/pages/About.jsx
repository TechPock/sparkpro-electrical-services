import { CheckCircle2, Compass, Flag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'
import ResponsiveImage from '../components/ResponsiveImage'
import Button from '../components/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { values, team } from '../data/site'

const approachStandards = [
  {
    title: 'Survey before we quote',
    text: 'We look at the existing installation before pricing work, so quotes reflect the real job — not an optimistic guess.',
  },
  {
    title: 'Safety before speed',
    text: 'Circuits are isolated, tested and confirmed before anything is left in service. No shortcuts around protection.',
  },
  {
    title: 'Clean, respectful working',
    text: 'Dust sheets, tidy cable routes and a clear-up at the end. Your home is treated like someone lives in it.',
  },
  {
    title: 'Explain, then hand over',
    text: 'You get a plain-English summary of the work, what was tested, and anything to keep an eye on.',
  },
]

export default function About() {
  useDocumentMeta({
    title: 'About SparkPro Electrical Services | Manchester Electricians',
    description:
      'Learn about SparkPro Electrical Services — brand identity, values, working approach and illustrative team profiles. A concept project prototype by TechPock.',
    image: '/images/hero-electrician.jpg',
  })

  return (
    <>
      <PageHero
        eyebrow="About the business"
        title="A modern electrical brand built around clarity and care"
        description="SparkPro Electrical Services is a concept project prototype: a complete brand and website built to show how a professional Manchester electrical business would present itself online."
        breadcrumbs={[{ label: 'About' }]}
      >
        <Button to="/contact" variant="accent" withArrow>
          Request a Quote
        </Button>
        <Button to="/services" variant="ghostLight">
          Explore services
        </Button>
      </PageHero>

      {/* Company background */}
      <section className="section">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="overflow-hidden rounded-[1.75rem] border border-navy-100 shadow-card">
                  <ResponsiveImage
                    name="hero-electrician"
                    alt="Electrician in a navy uniform holding a voltage tester in a modern fitted kitchen"
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="h-[340px] w-full object-cover object-center sm:h-[430px]"
                  />
                </div>
                <div className="absolute -bottom-6 -right-2 w-[13.5rem] rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:right-6">
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-electric-600">
                    Prototype note
                  </p>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-charcoal/70">
                    Team profiles and background details are illustrative, created for this concept project.
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Company background"
                title="Local service, professional standards"
                description="SparkPro is written as a small, established Manchester electrical business serving homeowners, landlords, property managers and local businesses."
              />
              <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-charcoal/70">
                <p>
                  The brand is built around a simple idea: electrical work is invisible most of the time, so the
                  experience of dealing with an electrician has to carry the trust. That means clear quotes,
                  realistic timelines, tidy work and a proper explanation before the invoice.
                </p>
                <p>
                  The business is presented as taking on planned work — installations, lighting design, board
                  upgrades — alongside reactive repairs and inspections, so customers can use one point of contact
                  instead of piecing jobs together.
                </p>
                <p className="rounded-xl border border-spark-300/60 bg-spark-100/50 p-4 text-[0.86rem] text-navy-800">
                  <strong className="font-bold">Disclosure:</strong> SparkPro Electrical Services is a Concept
                  Project Prototype developed by TechPock for portfolio and development purposes. It does not
                  represent an operating business, and no real qualifications, memberships or certifications are
                  claimed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-smoke">
        <div className="container-page">
          <SectionHeading
            eyebrow="Mission & vision"
            title="What the business sets out to do"
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Flag,
                label: 'Our mission',
                title: 'Make electrical work easy to understand',
                text: 'Give every customer a clear explanation of what is wrong, what it takes to fix it, and what it will cost — before any work begins. Trust comes from clarity, not sales pressure.',
              },
              {
                icon: Compass,
                label: 'Our vision',
                title: 'Be the electrician people recommend',
                text: 'Become the local name that homeowners and small businesses pass on to friends and neighbours, because the work was safe, the property was respected and the advice was honest.',
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 100}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-100 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-spark-400 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-white">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-electric-600">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-[1.2rem] font-bold text-navy-800">{item.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-charcoal/65">{item.text}</p>
                  <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-electric-50 transition-transform duration-500 group-hover:scale-150" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Core values"
            title="Four values that shape every job"
            description="These are the standards the brand is written around — and the ones the interface is designed to communicate."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <FeatureCard {...value} index={index + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why consider */}
      <section className="section bg-navy-900 text-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Why consider us"
                tone="dark"
                title="Reasons customers choose a local specialist"
                description="Electrical work carries risk when it is done badly. Choosing carefully is worth the extra conversation."
              />
            </div>
            <div className="space-y-4">
              {[
                {
                  title: 'One point of contact',
                  text: 'From the first enquiry through to handover, you deal with the same people who do the work.',
                },
                {
                  title: 'Work planned around your property',
                  text: 'Access, dust, pets and working hours are all discussed before the visit — not discovered on the day.',
                },
                {
                  title: 'Advice without upselling',
                  text: 'If a repair is the right answer, we say so. If a bigger job is needed, you get a clear reason why.',
                },
                {
                  title: 'Documented results',
                  text: 'Testing and inspection work is recorded, so you have something to show for the money you spend.',
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-spark-400/40 hover:bg-white/[0.07]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-spark-400" aria-hidden="true" />
                    <div>
                      <p className="text-[0.95rem] font-bold text-white">{item.title}</p>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-white/60">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Illustrative team"
            title="The people behind this concept project"
            description="Profiles below are illustrative placeholders representing the roles involved in a project of this type. No real qualifications or memberships are claimed."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 90}>
                <article className="card card-hover group h-full overflow-hidden">
                  <div className="relative aspect-[4/3.4] overflow-hidden bg-navy-100">
                    <ResponsiveImage
                      name={member.image.replace('/images/', '').replace('.jpg', '')}
                      alt={member.imageAlt}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-electric-600">
                      Illustrative
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-[1.05rem] font-bold text-navy-800">{member.name}</h3>
                    <p className="mt-1 text-[0.8rem] font-semibold text-electric-600">{member.role}</p>
                    <p className="mt-3 text-[0.87rem] leading-relaxed text-charcoal/65">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-[0.8rem] text-charcoal/45">
              These profiles exist to demonstrate layout and content structure only. SparkPro Electrical Services
              is not an operating business.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Working approach */}
      <section className="section bg-smoke">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Working approach"
              title="Service standards, start to finish"
              description="A repeatable process keeps quality consistent — whether the job is a two-hour repair or a multi-day installation."
            />
            <div className="space-y-3">
              {approachStandards.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-electric/30 hover:shadow-card">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric-50 text-[0.8rem] font-extrabold text-electric-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-bold text-navy-800">{item.title}</p>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-charcoal/65">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={320}>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-xl bg-navy-800 px-5 py-3.5 text-[0.88rem] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-900"
                >
                  See what we cover
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <CTASection
          title="Have a project in mind?"
          description="Tell us about the property and the work you need. We will come back with clear next steps and a written quote."
        />
      </section>
    </>
  )
}
