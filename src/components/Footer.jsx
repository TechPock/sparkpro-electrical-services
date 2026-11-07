import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock3, Facebook, Instagram, Linkedin, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { navigation, site } from '../data/site'
import { services } from '../data/services'

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 grid-pattern opacity-20" aria-hidden="true" />
      <div
        className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-electric-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[0.88rem] leading-relaxed text-white/55">
              A concept project prototype presenting a professional electrical services brand for
              homes and small businesses across Manchester.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {site.socials.map((social) => {
                const IconComponent = socialIcons[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (illustrative link)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-spark-400/50 hover:bg-white/5 hover:text-spark-300"
                  >
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-spark-300">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-[0.87rem] text-white/60 transition-colors hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[0.87rem] text-white/60 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Service links" className="lg:col-span-3">
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-spark-300">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[0.87rem] text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-spark-300">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-[0.87rem] text-white/60">
              <li className="block">
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-spark-400" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li className="block">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-spark-400" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-spark-400" aria-hidden="true" />
                <span>Manchester, United Kingdom</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-spark-400" aria-hidden="true" />
                <span>
                  Mon–Fri 8am–6pm
                  <br />
                  Sat 9am–4pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclosure */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-[0.74rem] leading-relaxed text-white/45">
            <span className="font-bold uppercase tracking-[0.12em] text-spark-300/80">
              Concept Project Prototype ·{' '}
            </span>
            {site.disclosure} Built by TechPock.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-[0.76rem] text-white/40 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-white/70">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white/70">
              Contact
            </Link>
            <span className="text-white/25">·</span>
            <span>Designed &amp; built by TechPock</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
