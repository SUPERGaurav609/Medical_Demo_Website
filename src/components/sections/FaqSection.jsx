import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { FAQS } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Interactive FAQ accordion with sharp corners, shadows, and alternating left/right reveal.
 */
function FaqSection() {
  const { copy } = useLanguage()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Help & Clarity"
            title={copy.sections.faqTitle}
            subtitle={copy.sections.faqSub}
            centered
          />
        </Reveal>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Reveal
                key={item.q}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 60}
              >
                <div className="overflow-hidden border border-slate-200 bg-white shadow-md shadow-emerald-950/5 transition hover:border-emerald-200 hover:shadow-lg">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-600 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-emerald-50/35 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
