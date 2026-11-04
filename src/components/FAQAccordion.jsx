import { useState, useId } from 'react'
import { Plus } from 'lucide-react'

/**
 * Accessible FAQ accordion: buttons + aria-expanded + region panels.
 */
export default function FAQAccordion({ items = [], defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="divide-y divide-navy-100 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div key={item.q} className={isOpen ? 'bg-electric-50/40' : 'bg-white'}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-electric-50/50 sm:px-6"
              >
                <span className="text-[0.97rem] font-bold text-navy-800">{item.q}</span>
                <span
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 border-electric-500 bg-electric-500 text-white'
                      : 'border-navy-200 text-navy-500'
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6"
            >
              <p className="max-w-3xl text-[0.92rem] leading-relaxed text-charcoal/70">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
