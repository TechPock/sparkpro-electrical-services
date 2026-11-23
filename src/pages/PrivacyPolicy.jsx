import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { site } from '../data/site'

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    paragraphs: [
      'This privacy policy is sample content created to demonstrate how a professional electrical services website would present its privacy information. It is illustrative only and does not describe a live business or a verified legal policy.',
      'SparkPro Electrical Services is a concept project prototype developed by TechPock for portfolio and development purposes. No real enquiries are collected, processed or stored by this website.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information collected through the contact form',
    paragraphs: [
      'The enquiry form in this prototype includes fields for your name, email address, phone number, service required, postcode, message and a privacy acknowledgement.',
      'In this frontend-only phase, submitting the form does not transmit or store any of that information. The confirmation message displayed after submission is a demonstration state and no data leaves your browser.',
    ],
  },
  {
    id: 'how-information-used',
    title: '3. How information would be used',
    paragraphs: [
      'In a live version of this website, enquiry details would be used only to respond to your request: understanding the work needed, arranging a visit, preparing a quote and keeping you updated about the job.',
      'Information would not be sold, rented or shared for marketing purposes, and communication would be limited to the enquiry and the work it relates to.',
    ],
  },
  {
    id: 'storage-protection',
    title: '4. Data storage and protection',
    paragraphs: [
      'A production version of this site would store enquiry data in a secured database with access limited to the people handling customer enquiries. Retention periods would be defined so that records are kept only as long as necessary.',
      'Because Phase 1 of this project is frontend-only, no database, server or storage layer exists, and no retention policy is currently in effect.',
    ],
  },
  {
    id: 'third-parties',
    title: '5. Third-party services',
    paragraphs: [
      'A live implementation might use third-party services such as email delivery, analytics or spam protection. Any such provider would be listed here with a short description of the data it processes.',
      'This prototype does not connect to any third-party service. Images and fonts are bundled locally with the project.',
    ],
  },
  {
    id: 'rights',
    title: '6. Your privacy rights',
    paragraphs: [
      'In a live service, you would have the right to ask what information is held about you, request a copy, ask for corrections, and ask for your details to be deleted where there is no ongoing obligation to keep them.',
      'Requests would normally be handled by the contact details listed on the contact page.',
    ],
  },
  {
    id: 'contact',
    title: '7. Contact information',
    paragraphs: [
      `Questions about this sample policy can be directed to ${site.email} or ${site.phone}. Both are illustrative contact details created for this concept project.`,
    ],
  },
]

export default function PrivacyPolicy() {
  useDocumentMeta({
    title: 'Privacy Policy | SparkPro Electrical Services',
    description:
      'Illustrative privacy policy content for the SparkPro Electrical Services concept project prototype by TechPock.',
  })

  return (
    <>
      <PageHero
        eyebrow="Legal & policy"
        title="Privacy Policy"
        description="Sample privacy information created for this concept project prototype. It demonstrates structure and tone only — it is not legal advice and does not describe an operating business."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-charcoal/45">
                  On this page
                </p>
                <nav aria-label="Policy sections" className="mt-4">
                  <ul className="space-y-2">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-start gap-2 text-[0.84rem] text-charcoal/60 transition-colors hover:text-electric-600"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-navy-200 transition-colors group-hover:bg-electric-500" />
                          {section.title.replace(/^\d+\.\s/, '')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-6 border-t border-navy-100 pt-5">
                  <p className="text-[0.72rem] text-charcoal/45">Last updated</p>
                  <p className="mt-0.5 text-[0.85rem] font-bold text-navy-800">4 November 2026</p>
                  <p className="mt-3 text-[0.72rem] text-charcoal/45">Version 1.0 · Prototype content</p>
                </div>
              </div>
            </aside>

            {/* Content */}
            <div>
              <Reveal>
                <div className="flex items-start gap-3 rounded-2xl border border-spark-300/70 bg-spark-100/60 p-5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" aria-hidden="true" />
                  <p className="text-[0.85rem] leading-relaxed text-navy-800">
                    <strong className="font-bold">Important:</strong> this is illustrative prototype content, not
                    legal advice or a verified policy for an operating business. It exists to demonstrate how a
                    professional service website presents privacy information.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10 space-y-10">
                {sections.map((section, index) => (
                  <Reveal key={section.id} delay={index * 50}>
                    <section id={section.id} className="scroll-mt-28">
                      <h2 className="text-[1.25rem] font-bold text-navy-800">{section.title}</h2>
                      <div className="mt-3 space-y-3">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <p
                            key={`${section.id}-p${paragraphIndex}`}
                            className="text-[0.93rem] leading-relaxed text-charcoal/70"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={120}>
                <div className="mt-12 flex flex-wrap items-center gap-3 rounded-2xl border border-navy-100 bg-smoke p-6">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-[0.88rem] font-bold text-electric-600 transition-colors hover:text-electric-700"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to home
                  </Link>
                  <span className="text-navy-200">|</span>
                  <Button to="/contact" variant="outline" size="sm">
                    Contact us
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
