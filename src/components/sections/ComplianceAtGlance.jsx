import { useLanguage } from '../../context/useLanguage'
import { RULE_AT_A_GLANCE, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Displays "The rule at a glance" UP FSDA compliance table with sharp corners, rich shadow, and smooth reveal.
 */
function ComplianceAtGlance() {
  const { lang, copy } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-slate-50/70 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="UP FSDA Guidelines"
            title={copy.sections.ruleTitle}
            subtitle={copy.sections.ruleSub}
            hindiSubtitle={`Verified & Updated: ${STORE_INFO.stockUpdatedOn}`}
          />
        </Reveal>

        <Reveal direction="right" delay={100}>
          <div className="mt-6 overflow-hidden border border-emerald-200/80 bg-white shadow-lg shadow-emerald-950/10">
            <div className="divide-y divide-emerald-100">
              {RULE_AT_A_GLANCE.map((row) => {
                const label = lang === 'hi' ? row.hiKey : row.key
                const val =
                  lang === 'hi'
                    ? row.hiValue
                    : lang === 'hinglish'
                      ? row.hinglishValue
                      : row.value
                return (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 sm:grid-cols-12"
                  >
                    <div className="bg-emerald-50/85 px-4 py-3 text-sm font-semibold text-emerald-800 sm:col-span-3 sm:px-6 sm:py-4">
                      {label}
                    </div>
                    <div className="bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 sm:col-span-9 sm:px-6 sm:py-4">
                      {val}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ComplianceAtGlance
