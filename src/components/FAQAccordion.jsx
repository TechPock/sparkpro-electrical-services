import { useEffect, useRef, useState, useId } from 'react'
import { Plus } from 'lucide-react'

const DURATION = 340
const EASING = 'cubic-bezier(0.42, 0, 0.58, 1)'

/**
 * Animated panel.
 *
 * Animates a real pixel height (measured from the content) instead of
 * `0fr → 1fr`, so the motion is perfectly even from the first frame to the
 * last. Also animates opacity so text fades in rather than snapping.
 */
function Panel({ id, labelledBy, open, children }) {
  const innerRef = useRef(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    const element = innerRef.current
    if (!element) return

    const measure = () => setContentHeight(element.scrollHeight)
    measure()

    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      style={{
        height: open ? contentHeight : 0,
        opacity: open ? 1 : 0,
        transition: `height ${DURATION}ms ${EASING}, opacity ${DURATION}ms ${EASING}`,
        overflow: 'hidden',
        willChange: 'height',
      }}
      className="motion-reduce:transition-none"
    >
      <div ref={innerRef}>{children}</div>
    </div>
  )
}

/**
 * Accessible FAQ accordion with a smooth open/close animation.
 *
 * - pixel-accurate height animation (no snap, no hard-coded max-height)
 * - content is re-measured on resize / font load via ResizeObserver
 * - keyboard accessible: real buttons with aria-expanded / aria-controls
 * - respects prefers-reduced-motion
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
          <div
            key={item.q}
            className={`transition-colors duration-500 ${isOpen ? 'bg-electric-50/40' : 'bg-white'}`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-300 hover:bg-electric-50/50 sm:px-6"
              >
                <span className="text-[0.97rem] font-bold text-navy-800">{item.q}</span>
                <span
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                    isOpen
                      ? 'rotate-45 border-electric-500 bg-electric-500 text-white'
                      : 'border-navy-200 text-navy-500 group-hover:border-electric-400 group-hover:text-electric-500'
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <Panel id={panelId} labelledBy={buttonId} open={isOpen}>
              <p className="max-w-3xl px-5 pb-5 text-[0.92rem] leading-relaxed text-charcoal/70 sm:px-6">
                {item.a}
              </p>
            </Panel>
          </div>
        )
      })}
    </div>
  )
}
