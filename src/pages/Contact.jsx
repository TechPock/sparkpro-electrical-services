import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Send,
  RotateCcw,
  Info,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { FormField, CheckboxField } from '../components/FormField'
import useDocumentMeta from '../hooks/useDocumentMeta'
import FAQAccordion from '../components/FAQAccordion'
import { site, generalFaqs } from '../data/site'
import { services } from '../data/services'
import { submitEnquiry, isLiveDeliveryConfigured } from '../lib/contactEndpoint'

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  postcode: '',
  message: '',
  privacy: false,
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
const ukPostcodePattern = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i

function validateField(name, values) {
  const value = values[name]

  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Please enter your full name.'
      if (value.trim().length < 2) return 'Please enter at least 2 characters.'
      return ''
    case 'email':
      if (!value.trim()) return 'Please enter your email address.'
      if (!emailPattern.test(value.trim())) return 'Please enter a valid email address, for example name@example.com.'
      return ''
    case 'phone':
      if (!value.trim()) return 'Please enter a contact number.'
      if (value.replace(/[^\d]/g, '').length < 9) return 'Please enter a valid phone number (at least 9 digits).'
      return ''
    case 'service':
      if (!value) return 'Please select the service you need.'
      return ''
    case 'postcode':
      if (!value.trim()) return 'Please enter your postcode.'
      if (!ukPostcodePattern.test(value.trim())) return 'Please enter a valid UK postcode, for example M1 4AB.'
      return ''
    case 'message':
      if (!value.trim()) return 'Please tell us a little about the work needed.'
      if (value.trim().length < 15) return 'Please add a little more detail (at least 15 characters).'
      return ''
    case 'privacy':
      if (!value) return 'Please confirm you have read the privacy policy.'
      return ''
    default:
      return ''
  }
}

const fieldOrder = ['fullName', 'email', 'phone', 'service', 'postcode', 'message', 'privacy']

export default function Contact() {
  useDocumentMeta({
    title: 'Contact SparkPro Electrical Services | Request a Quote',
    description:
      'Request a quote or ask a question about electrical work in Manchester. Frontend demo form with validation — concept project prototype by TechPock.',
    image: '/images/service-repairs.jpg',
  })

  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [simulateError, setSimulateError] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    const nextValues = { ...values, [name]: nextValue }
    setValues(nextValues)

    // Live-validate fields that have already been touched
    if (touched[name] || errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, nextValues) }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, values) }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Hardening: ignore extra submits while one is already processing
    if (status === 'submitting') return

    const nextErrors = {}
    fieldOrder.forEach((field) => {
      const message = validateField(field, values)
      if (message) nextErrors[field] = message
    })

    setErrors(nextErrors)
    setTouched(Object.fromEntries(fieldOrder.map((field) => [field, true])))

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      const firstInvalid = fieldOrder.find((field) => nextErrors[field])
      const element = document.getElementById(firstInvalid)
      element?.focus()
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setStatus('submitting')
    try {
      // Demo mode by default (no network, no storage). Live delivery only when
      // VITE_CONTACT_ENDPOINT is configured and approved by the project lead.
      await submitEnquiry(values, { simulateFailure: simulateError })
      setStatus('success')
    } catch (error) {
      setSubmitError(error?.message || '')
      setStatus('error')
    }
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setStatus('idle')
    setSimulateError(false)
    setSubmitError('')
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote or ask a question"
        description="Tell us about the property and the work you need. The more detail you share, the more useful the first reply will be."
        breadcrumbs={[{ label: 'Contact' }]}
      >
        <Button
          href={`tel:${site.phone.replace(/\s/g, '')}`}
          variant="accent"
          size="lg"
          className="h-14 w-full justify-center px-6 sm:w-[13.5rem]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{site.phone}</span>
        </Button>
        <Button
          href={`mailto:${site.email}`}
          variant="ghostLight"
          size="lg"
          className="h-14 w-full justify-center px-6 sm:w-[13.5rem]"
        >
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Email us</span>
        </Button>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            {/* Contact information */}
            <div>
              <Reveal>
                <span className="eyebrow">Get in touch</span>
                <h2 className="mt-5 text-display-sm">Straightforward contact, no call centre</h2>
                <p className="mt-4 text-[0.96rem] leading-relaxed text-charcoal/70">
                  Send the form or use the details below. Enquiries are answered during business hours, with urgent
                  electrical issues prioritised.
                </p>
              </Reveal>

              <div className="mt-8 space-y-3">
                {[
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: site.phone,
                    href: `tel:${site.phone.replace(/\s/g, '')}`,
                    note: 'Illustrative number',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: site.email,
                    href: `mailto:${site.email}`,
                    note: 'Illustrative address',
                  },
                  {
                    icon: MapPin,
                    label: 'Location',
                    value: 'Manchester, United Kingdom',
                    note: 'Service area is illustrative',
                  },
                ].map((item, index) => (
                  <Reveal key={item.label} delay={index * 70}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-electric/30 hover:shadow-card">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-600 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-white">
                        <item.icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 block break-words text-[0.95rem] font-bold text-navy-800 transition-colors hover:text-electric-600"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-[0.95rem] font-bold text-navy-800">{item.value}</p>
                        )}
                        <p className="mt-0.5 text-[0.74rem] text-charcoal/45">{item.note}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={160}>
                <div className="mt-4 rounded-2xl border border-navy-100 bg-smoke p-5">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-electric-600">
                    What happens next
                  </p>
                  <ol className="mt-3 space-y-2.5">
                    {[
                      'We read your enquiry and confirm which service fits.',
                      'You get a reply with questions or a site visit offer.',
                      'A written quote follows, with no obligation to proceed.',
                    ].map((line, index) => (
                      <li key={line} className="flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-charcoal/70">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[0.66rem] font-extrabold text-navy-700 shadow-sm">
                          {index + 1}
                        </span>
                        {line}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

            </div>

            {/* Form */}
            <Reveal delay={100}>
              <div className="rounded-[1.75rem] border border-navy-100 bg-white p-6 shadow-card sm:p-8">
                {/* Success state */}
                {status === 'success' ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-200/60" aria-hidden="true" />
                      <CheckCircle2 className="relative h-8 w-8" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-[1.5rem] font-bold text-navy-800">Demo confirmation</h2>
                    <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-charcoal/70">
                      {isLiveDeliveryConfigured ? (
                        <>Your enquiry has been passed to the email delivery endpoint configured for this
                        deployment. A copy is sent to the business inbox and the reply-to address is the email
                        you provided.</>
                      ) : (
                        <>This is a frontend demonstration. Your details were <strong>not</strong> sent, stored or
                        emailed anywhere — no backend or email service is connected in this phase of the project.</>
                      )}
                    </p>
                    <div className="mt-5 w-full max-w-md rounded-xl border border-spark-300/60 bg-spark-100/50 p-4 text-left">
                      <p className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-navy-800">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-500" aria-hidden="true" />
                        In a live version, an enquiry like this would be acknowledged by email and followed up during
                        business hours.
                      </p>
                    </div>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Button type="button" onClick={resetForm} variant="primary" withArrow>
                        Submit another enquiry
                      </Button>
                      <Button to="/services" variant="outline">
                        Browse services
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-[1.35rem] font-bold text-navy-800">Enquiry form</h2>
                        <p className="mt-1.5 text-[0.86rem] text-charcoal/60">
                          Fields marked <span className="font-bold text-red-500">*</span> are required.
                        </p>
                      </div>
                      <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-smoke px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-charcoal/50 sm:inline-flex">
                        <Send className="h-3 w-3" aria-hidden="true" />
                        Demo
                      </span>
                    </div>

                    {/* Error banner */}
                    {status === 'error' && (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                      >
                        <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-600" aria-hidden="true" />
                        <div>
                          <p className="text-[0.86rem] font-bold text-red-800">
                            {Object.keys(errors).length > 0
                              ? 'Please check the highlighted fields.'
                              : 'Demo submission could not be completed.'}
                          </p>
                          <p className="mt-1 text-[0.8rem] leading-relaxed text-red-700">
                            {Object.keys(errors).length > 0
                              ? 'Some required information is missing or incorrectly formatted.'
                              : isLiveDeliveryConfigured && submitError
                                ? submitError
                                : 'This is a simulated error shown for demonstration purposes. Nothing was sent anywhere.'}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <FormField
                        label="Full Name"
                        name="fullName"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.fullName ? errors.fullName : ''}
                        required
                        placeholder="Jane Smith"
                        autoComplete="name"
                      />
                      <FormField
                        label="Email Address"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email ? errors.email : ''}
                        required
                        placeholder="jane@example.com"
                        autoComplete="email"
                      />
                      <FormField
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.phone ? errors.phone : ''}
                        required
                        placeholder="07123 456789"
                        autoComplete="tel"
                      />
                      <FormField
                        label="Service Required"
                        name="service"
                        as="select"
                        options={[...services.map((service) => service.title), 'General enquiry', 'Not sure yet']}
                        value={values.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.service ? errors.service : ''}
                        required
                      />
                      <FormField
                        label="Postcode"
                        name="postcode"
                        value={values.postcode}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.postcode ? errors.postcode : ''}
                        required
                        placeholder="M1 4AB"
                        autoComplete="postal-code"
                        hint="Used to confirm the illustrative service area only."
                      />
                      <div className="hidden sm:block" aria-hidden="true" />
                      <div className="sm:col-span-2">
                        <FormField
                          label="Message"
                          name="message"
                          as="textarea"
                          value={values.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.message ? errors.message : ''}
                          required
                          rows={5}
                          placeholder="Tell us about the property and the work you have in mind…"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <CheckboxField
                          name="privacy"
                          checked={values.privacy}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.privacy ? errors.privacy : ''}
                          label="I have read and understood the"
                          link={
                            <Link to="/privacy-policy" className="font-semibold text-electric-600 underline decoration-electric-300 underline-offset-2 hover:text-electric-700">
                              privacy policy
                            </Link>
                          }
                        />
                      </div>
                    </div>

                    {/* Demo error toggle */}
                    <div className="mt-6 rounded-xl border border-dashed border-navy-200 bg-smoke/70 p-4">
                      <label htmlFor="simulateError" className="flex cursor-pointer items-start gap-2.5">
                        <input
                          id="simulateError"
                          name="simulateError"
                          type="checkbox"
                          checked={simulateError}
                          onChange={(event) => setSimulateError(event.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-navy-300 accent-electric-500"
                        />
                        <span className="text-[0.8rem] leading-relaxed text-charcoal/65">
                          <span className="font-bold text-navy-800">Prototype control:</span> simulate a failed
                          submission to preview the error state.
                        </span>
                      </label>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        loading={status === 'submitting'}
                        className="w-full sm:w-auto"
                      >
                        {status === 'submitting' ? 'Sending enquiry…' : 'Submit Enquiry'}
                      </Button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[0.85rem] font-semibold text-charcoal/60 transition-colors hover:text-navy-800"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Clear form
                      </button>
                      {status === 'submitting' && (
                        <span className="inline-flex items-center gap-2 text-[0.8rem] text-charcoal/50">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          Demo submission in progress…
                        </span>
                      )}
                    </div>

                    <p className="mt-4 flex items-start gap-2 text-[0.74rem] leading-relaxed text-charcoal/45">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      This form is a frontend demonstration only. Nothing is sent, stored or emailed. Phase 1 of this
                      project has no backend integration.
                    </p>
                  </form>
                )}
              </div>
                  {/* Business hours */}
                  <Reveal delay={220}>
                  <div className="mt-6 rounded-2xl bg-navy-900 p-6 text-white">
                    <p className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-spark-300">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      Business hours
                    </p>
                    <dl className="mt-4 space-y-2.5">
                      {site.hours.map((entry) => (
                        <div
                          key={entry.day}
                          className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5 text-[0.86rem] last:border-0 last:pb-0"
                        >
                          <dt className="text-white/60">{entry.day}</dt>
                          <dd className="font-semibold text-white">{entry.time}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-[0.72rem] leading-relaxed text-white/40">
                      Hours are illustrative and part of this concept project prototype.
                    </p>
                  </div>
                </Reveal>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Alternative contact CTA + FAQs */}
      <section className="section bg-smoke">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div>
              <Reveal>
                <span className="eyebrow">Prefer to talk?</span>
                <h2 className="mt-5 text-display-sm">Call or email instead</h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/70">
                  Some jobs are easier to explain in a conversation. If you would rather not fill in a form, use the
                  contacts below — or ask us to call you back at a convenient time.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <Button
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    variant="primary"
                    size="lg"
                    className="h-14 w-full justify-center px-6 sm:w-[15.5rem]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call {site.phone}</span>
                  </Button>
                  <Button
                    href={`mailto:${site.email}`}
                    variant="outline"
                    size="lg"
                    className="h-14 w-full justify-center px-6 sm:w-[15.5rem]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send an email</span>
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-5 text-[0.76rem] leading-relaxed text-charcoal/45">
                  All contact details on this website are illustrative and relate to a concept project prototype.
                </p>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <h2 className="text-[1.35rem] font-bold text-navy-800">Before you send an enquiry</h2>
                <p className="mt-2 text-[0.9rem] text-charcoal/60">
                  A few quick answers that might save you a step.
                </p>
              </Reveal>
              <div className="mt-5">
                <Reveal delay={80}>
                  <FAQAccordion items={generalFaqs.slice(0, 4)} defaultOpen={-1} />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
