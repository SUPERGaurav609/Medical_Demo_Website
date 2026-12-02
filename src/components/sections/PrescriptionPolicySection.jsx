import { BadgeIndianRupee, FileCheck2, ShieldAlert, Snowflake } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const POLICIES = [
  {
    icon: FileCheck2,
    title: 'Valid Prescription Mandatory',
    desc: 'Schedule H, H1 & X medicines are dispensed only against a valid registered doctor prescription.',
  },
  {
    icon: Snowflake,
    title: 'Cold-Chain & Safe Storage',
    desc: '2°C - 8°C temperature-monitored storage for insulin, vaccines, and sensitive biologicals.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Strict MRP Pricing',
    desc: 'Zero overcharging—every medicine and medical device is billed at or below printed MRP.',
  },
  {
    icon: ShieldAlert,
    title: 'No Unapproved Claims',
    desc: 'Honest, factual product information with zero unapproved medical or miracle cure claims.',
  },
]

/**
 * Regulatory safety pledges aligned with UP FSDA, with sharp shadowed cards and left/right reveal.
 */
function PrescriptionPolicySection() {
  const { copy } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Safety & Compliance"
            title={copy.sections.policyTitle}
            subtitle={copy.sections.policySub}
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POLICIES.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 70}
              >
                <div className="h-full border border-emerald-100 bg-emerald-50/35 p-5 shadow-md shadow-emerald-950/10 transition hover:shadow-xl">
                  <span className="flex h-10 w-10 items-center justify-center bg-emerald-600 text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PrescriptionPolicySection
