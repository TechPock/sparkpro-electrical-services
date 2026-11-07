import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Zap,
  Star,
  ShieldCheck,
  Clock3,
  MapPin,
  CheckCircle2,
  Phone,
  Sparkles,
} from 'lucide-react'

import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceGrid from '../components/ServiceGrid'
import ResponsiveImage from '../components/ResponsiveImage'
import FeatureCard from '../components/FeatureCard'
import TestimonialCard from '../components/TestimonialCard'
import CTASection from '../components/CTASection'
import Icon from '../components/Icon'
import useDocumentMeta from '../hooks/useDocumentMeta'

import { services } from '../data/services'
import {
  site,
  trustHighlights,
  whyChooseUs,
  processSteps,
  testimonials,
  serviceAreas,
} from '../data/site'

export default function Home() {
  useDocumentMeta({
    title: 'SparkPro Electrical Services | Electricians in Manchester',
    description:
      'Reliable electrical services for your home and business in Manchester — installation, repairs, lighting, fuse board upgrades, inspection and emergency support. Concept project prototype.',
    image: '/images/hero-electrician.jpg',
  })

  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="relative flex flex-col justify-center overflow-hidden bg-navy-900 pb-24 sm:pb-28 lg:min-h-[calc(100vh-7.25rem)] lg:pb-24">
        <div className="absolute inset-0 grid-pattern opacity-[0.35]" aria-hidden="true" />
        <div
          className="aurora-blob absolute -left-32 -top-24 h-[26rem] w-[26rem] rounded-full bg-electric-600/35 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="aurora-blob absolute -right-20 top-1/3 h-[22rem] w-[22rem] rounded-full bg-spark-400/15 blur-[110px]"
          style={{ animationDelay: '-7s' }}
          aria-hidden="true"
        />

        <div className="container-page relative w-full">
          <div className="grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-0 lg:pt-0">
            {/* Copy */}
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-spark-300 backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-spark-400" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-spark-400" />
                  </span>
                  Manchester · Residential &amp; Commercial
                </span>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-[3.4rem] lg:mt-5 lg:text-[clamp(2.5rem,3.9vw,3.5rem)]">
                  Reliable electrical services for your{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 text-spark-400">home &amp; business</span>
                    <svg
                      className="absolute -bottom-2 left-0 z-0 w-full text-electric-400/50"
                      viewBox="0 0 300 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 9C60 3 180 2 298 7"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="animate-draw"
                      />
                    </svg>
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-white/70 lg:mt-5 lg:text-[0.98rem]">
                  From a single socket to a full installation, SparkPro presents a modern, safety-first
                  approach to electrical work — clear quotes, tidy jobs and plain-English advice for
                  homeowners, landlords and small businesses.
                </p>
              </Reveal>

              <Reveal delay={230}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-7">
                  <Button to="/contact" variant="accent" size="lg" withArrow>
                    Request a Quote
                  </Button>
                  <Button to="/services" variant="ghostLight" size="lg">
                    Explore Our Services
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-7 lg:mt-8 lg:pt-6">
                  {[
                    { icon: ShieldCheck, label: 'Safety-first working' },
                    { icon: Clock3, label: 'Clear arrival windows' },
                    { icon: CheckCircle2, label: 'Written quotes' },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 text-[0.82rem] font-semibold text-white/65"
                    >
                      <item.icon className="h-4 w-4 text-spark-400" aria-hidden="true" />
                      {item.label}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Visual */}
            <Reveal delay={180} className="relative">
              <div className="relative mx-auto max-w-[520px] lg:max-w-none">
                <div
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-electric-500/25 via-transparent to-spark-400/20 blur-xl"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 shadow-2xl">
                  <ResponsiveImage
                    name="hero-electrician"
                    alt="Electrician in a navy uniform holding a voltage tester in a modern fitted kitchen"
                    sizes="(min-width: 1024px) 44vw, (min-width: 640px) 90vw, 100vw"
                    priority
                    className="h-[340px] w-full object-cover object-[center_18%] sm:h-[420px] lg:h-[clamp(320px,52vh,440px)]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Floating badge — top left */}
                  <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-lg backdrop-blur">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-800 text-spark-400">
                      <Zap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[0.68rem] font-bold uppercase tracking-wide text-electric-600">
                        Concept Prototype
                      </p>
                      <p className="text-[0.66rem] text-charcoal/55">Illustrative content</p>
                    </div>
                  </div>

                  {/* Floating card — bottom */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-navy-950/70 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-spark-300">
                          Sample feedback
                        </p>
                        <p className="mt-1 text-[0.86rem] font-semibold text-white">
                          “Clear quote, tidy work, explained everything.”
                        </p>
                      </div>
                      <div className="hidden shrink-0 text-right sm:block">
                        <div className="flex items-center justify-end gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-spark-400 text-spark-400" aria-hidden="true" />
                          ))}
                        </div>
                        <p className="mt-1 text-[0.62rem] text-white/45">Sample content</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating stat chip */}
                <div className="absolute -left-5 top-[42%] hidden animate-float rounded-2xl border border-navy-100 bg-white p-4 shadow-card xl:block">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-spark-100 text-navy-800">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[1.05rem] font-extrabold leading-none text-navy-800">6 services</p>
                      <p className="mt-1 text-[0.7rem] text-charcoal/55">Homes &amp; small business</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </section>

      {/* Overlapping trust bar — segmented cells (Issue 3) */}
      <div className="container-page relative z-10 -mt-16 sm:-mt-20">
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
          <div className="grid divide-y divide-navy-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {trustHighlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="h-full">
                <div
                  className={`group flex h-full items-start gap-3 p-5 transition-colors duration-300 hover:bg-electric-50/40 sm:p-6 ${
                    index > 0 ? 'lg:border-l lg:border-navy-100' : ''
                  } ${index % 2 === 1 ? 'sm:border-l sm:border-navy-100' : ''} ${
                    index >= 2 ? 'sm:border-t sm:border-navy-100' : ''
                  }`}
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-600 ring-1 ring-electric/10 transition-all duration-300 group-hover:bg-electric-500 group-hover:text-white">
                    <Icon name={item.icon} className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.88rem] font-bold leading-snug text-navy-800">{item.title}</p>
                    <p className="mt-1 text-[0.78rem] leading-snug text-charcoal/60">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ============================ SERVICES ============================ */}
      <section className="section pt-20 sm:pt-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Electrical services, clearly explained"
              description="Six focused services covering the work homeowners, landlords and small businesses ask for most often."
            />
            <Reveal delay={120}>
              <Button to="/services" variant="outline" size="md" withArrow className="shrink-0">
                View all services
              </Button>
            </Reveal>
          </div>

          <div className="mt-12">
            <ServiceGrid services={services} />
          </div>
        </div>
      </section>

      {/* ========================== WHY CHOOSE US ========================== */}
      <section className="section bg-smoke">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <ResponsiveImage
                  name="service-inspection"
                  alt="Electrician testing a consumer unit during an electrical inspection"
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="h-[360px] w-full object-cover object-center sm:h-[440px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" aria-hidden="true" />
              </div>
              <div className="absolute -bottom-6 right-4 w-[15rem] rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-electric-600">
                  Our approach
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-charcoal/70">
                  Explain the fault, agree the work, test the result. Every visit, every time.
                </p>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Why choose us"
                title="Professional work, without the guesswork"
                description="A calm, methodical approach to electrical work — the details that make a service business feel trustworthy."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {whyChooseUs.map((item, index) => (
                  <Reveal key={item.title} delay={index * 70}>
                    <FeatureCard {...item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== HOW IT WORKS =========================== */}
      <section className="section relative overflow-hidden">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="From enquiry to completion in four steps"
            description="No complicated process — just a clear route from your first message to the finished job."
            align="center"
          />

          <div className="relative mt-14">
            {/* connector line */}
            <div
              className="absolute left-0 right-0 top-[2.6rem] hidden h-[2px] bg-gradient-to-r from-electric-100 via-electric-300 to-spark-300 lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {processSteps.map((step, index) => (
                <Reveal key={step.step} delay={index * 100} className="relative">
                  <div className="group relative flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/30 hover:shadow-card">
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-spark-400 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-white">
                        <Icon name={step.icon} className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[1.6rem] font-extrabold leading-none text-navy-100 transition-colors duration-300 group-hover:text-electric-100">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[1rem] font-bold text-navy-800">{step.title}</h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-charcoal/65">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================== ABOUT PREVIEW =========================== */}
      <section className="section bg-navy-900 text-white">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="About SparkPro"
                tone="dark"
                title="A local electrical brand built on follow-through"
                description="SparkPro is presented as a Manchester-based electrical services business for this concept project — the kind of local operator that turns up on time, explains the problem clearly and leaves the property better than it found it."
              />
              <Reveal delay={200}>
                <ul className="mt-7 space-y-3">
                  {[
                    'Residential and light commercial electrical work',
                    'Safety-first testing before any handover',
                    'Straightforward written quotes, no surprises',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 text-[0.92rem] text-white/70">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-spark-400" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={260}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/about" variant="accent" withArrow>
                    More about us
                  </Button>
                  <Button to="/contact" variant="ghostLight">
                    Talk to us
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { value: '6', label: 'Core services', text: 'From installation to emergency support' },
                  { value: '8+', label: 'Sample areas', text: 'Manchester and surrounding districts' },
                  { value: '4', label: 'Working steps', text: 'Enquiry, quote, arrange, complete' },
                  { value: '100%', label: 'Concept project', text: 'Prototype built by TechPock' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-spark-400/40 hover:bg-white/[0.07]"
                  >
                    <p className="text-[2rem] font-extrabold leading-none text-spark-400">{stat.value}</p>
                    <p className="mt-2 text-[0.86rem] font-bold text-white">{stat.label}</p>
                    <p className="mt-1 text-[0.76rem] leading-snug text-white/50">{stat.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ TESTIMONIALS ============================ */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Sample testimonials"
            title="What customers say (illustrative)"
            description="These testimonials are sample content created for this concept project. They do not represent real customer reviews."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.meta} delay={index * 90} className="h-full">
                <TestimonialCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ SERVICE AREA ============================ */}
      <section className="section bg-smoke">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Service area"
                title="Manchester and the surrounding districts"
                description="SparkPro is presented as covering Manchester and nearby areas for planned and reactive electrical work. Coverage shown here is illustrative only."
              />
              <Reveal delay={180}>
                <div className="mt-7 flex flex-wrap gap-2">
                  {serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-[0.8rem] font-semibold text-navy-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-500 hover:text-electric-600"
                    >
                      <MapPin className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
                      {area}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-6 text-[0.8rem] text-charcoal/50">
                  Not sure if your postcode is covered? Mention it in your enquiry and we will confirm.
                </p>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-navy-100 bg-white p-6 shadow-card">
                <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
                <div className="relative">
                  {/* Stylised map illustration */}
                  <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label="Illustrative map of the Manchester service area">
                    <defs>
                      <linearGradient id="mapFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#EFF4FE" />
                        <stop offset="100%" stopColor="#DCE7FD" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="260" rx="18" fill="url(#mapFill)" />
                    <g stroke="#93AAC3" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.6">
                      <path d="M0 70h400M0 130h400M0 190h400M80 0v260M180 0v260M280 0v260" />
                    </g>
                    <path
                      d="M60 190c40-14 52-52 96-58s58-40 96-38 46 34 84 28"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="8 8"
                      opacity="0.55"
                    />
                    {[
                      { x: 84, y: 178, label: 'Salford' },
                      { x: 196, y: 128, label: 'Manchester' },
                      { x: 300, y: 168, label: 'Stockport' },
                      { x: 262, y: 66, label: 'Oldham' },
                      { x: 126, y: 74, label: 'Bury' },
                    ].map((pin, i) => (
                      <g key={pin.label}>
                        <circle cx={pin.x} cy={pin.y} r="16" fill="#2563EB" opacity="0.10">
                          <animate
                            attributeName="r"
                            values="10;20;10"
                            dur="3s"
                            begin={`${i * 0.4}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle cx={pin.x} cy={pin.y} r="5" fill="#10243A" />
                        <circle cx={pin.x} cy={pin.y} r="2" fill="#FACC15" />
                        <text
                          x={pin.x}
                          y={pin.y - 14}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#202A35"
                        >
                          {pin.label}
                        </text>
                      </g>
                    ))}
                    <g transform="translate(196 128)">
                      <circle r="22" fill="none" stroke="#2563EB" strokeWidth="1.5" opacity="0.4">
                        <animate attributeName="r" values="14;30;14" dur="4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.5;0;0.5" dur="4s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  </svg>
                  <div className="mt-5 flex items-center justify-between rounded-xl bg-navy-800 px-4 py-3">
                    <div>
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-spark-300">
                        Based in
                      </p>
                      <p className="text-[0.9rem] font-bold text-white">Manchester, England</p>
                    </div>
                    <a
                      href={`tel:${site.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 text-[0.78rem] font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call us
                    </a>
                  </div>
                  <p className="mt-3 text-center text-[0.7rem] text-charcoal/45">
                    Illustrative map — not a real coverage boundary
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================== FINAL CTA ============================== */}
      <section className="pt-16 sm:pt-20">
        <CTASection />
      </section>

      {/* Quick links strip */}
      <section className="pb-16">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[0.82rem] font-semibold text-charcoal/55">
            <span>Popular:</span>
            {services.slice(0, 3).map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-smoke px-3.5 py-1.5 transition-colors hover:bg-electric-50 hover:text-electric-600"
              >
                {service.title}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
