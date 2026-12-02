import { BadgeIndianRupee, FileCheck2, ShieldAlert, Snowflake } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const POLICIES = [
  {
    icon: FileCheck2,
    title: {
      en: 'Valid Prescription Mandatory',
      hi: 'वैध प्रिस्क्रिप्शन अनिवार्य',
      hinglish: 'Valid Prescription Zaroori Hai',
    },
    desc: {
      en: 'Schedule H, H1 & X medicines are dispensed only against a valid registered doctor prescription.',
      hi: 'शेड्यूल H, H1 और X दवाएं केवल डॉक्टर के वैध प्रिस्क्रिप्शन पर ही दी जाती हैं।',
      hinglish: 'Schedule H, H1 aur X dawaiyan sirf doctor ke valid prescription par hi milti hain.',
    },
  },
  {
    icon: Snowflake,
    title: {
      en: 'Cold-Chain & Safe Storage',
      hi: 'कोल्ड-चेन और सुरक्षित स्टोरेज',
      hinglish: 'Cold-Chain & Safe Storage',
    },
    desc: {
      en: '2°C - 8°C temperature-monitored storage for insulin, vaccines, and sensitive biologicals.',
      hi: 'इंसुलिन, वैक्सीन और संवेदनशील दवाओं के लिए 2°C - 8°C तापमान नियंत्रित स्टोरेज।',
      hinglish: 'Insulin, vaccines aur sensitive medicines ke liye 2°C - 8°C temperature storage.',
    },
  },
  {
    icon: BadgeIndianRupee,
    title: {
      en: 'Strict MRP Pricing',
      hi: 'सख्त MRP मूल्य पालन',
      hinglish: 'Strict MRP Pricing Guarantee',
    },
    desc: {
      en: 'Zero overcharging—every medicine and medical device is billed at or below printed MRP.',
      hi: 'MRP से अधिक कीमत नहीं—हर दवा और मेडिकल डिवाइस छपे हुए MRP या उससे कम पर ही मिलती है।',
      hinglish: 'MRP se zyada bilkul nahi—har dawa aur device printed MRP ya kam price par milta hai.',
    },
  },
  {
    icon: ShieldAlert,
    title: {
      en: 'No Unapproved Claims',
      hi: 'बिना मंजूरी कोई दावा नहीं',
      hinglish: 'Bina Approval Koi Claim Nahi',
    },
    desc: {
      en: 'Honest, factual product information with zero unapproved medical or miracle cure claims.',
      hi: 'सटीक और प्रमाणित जानकारी—कोई भी अनधिकृत या भ्रामक चिकित्सीय दावा नहीं।',
      hinglish: 'Sahi aur factual jaankari—koi bhi bina approval wala medical claim nahi.',
    },
  },
]

/**
 * Regulatory safety pledges aligned with UP FSDA in EN / HI / Hinglish.
 */
function PrescriptionPolicySection() {
  const { copy, pick } = useLanguage()

  return (
    <section className="border-t border-emerald-100 bg-gradient-to-b from-emerald-50/70 to-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.safetyBadge}
            title={copy.sections.policyTitle}
            subtitle={copy.sections.policySub}
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POLICIES.map((item, idx) => {
            const Icon = item.icon
            const stepNum = String(idx + 1).padStart(2, '0')
            return (
              <Reveal
                key={item.title.en}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 70}
              >
                <div className="h-full border border-slate-200 border-t-4 border-t-emerald-600 bg-white p-6 shadow-lg shadow-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center bg-emerald-600 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xl font-extrabold text-emerald-200">
                      {stepNum}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pick(item.desc)}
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
