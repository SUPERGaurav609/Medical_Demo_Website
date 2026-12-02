import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'

const STATS = [
  {
    value: '10+ Years',
    label: {
      en: 'Clinical & Pharmacy Heritage',
      hi: 'चिकित्सा और फार्मेसी अनुभव',
      hinglish: 'Clinical & Pharmacy Experience',
    },
  },
  {
    value: '24/7',
    label: {
      en: 'Licensed Dispensary Support',
      hi: '24/7 लाइसेंस प्राप्त फार्मेसी सेवा',
      hinglish: '24/7 Licensed Pharmacy Support',
    },
  },
  {
    value: '2,500+',
    label: {
      en: 'Verified Medicines in Catalog',
      hi: 'सत्यापित दवाओं की सूची',
      hinglish: 'Verified Medicines Catalog',
    },
  },
  {
    value: '100%',
    label: {
      en: 'MRP & UP FSDA Compliant',
      hi: 'MRP और UP FSDA अनुपालित',
      hinglish: 'MRP & UP FSDA Compliant',
    },
  },
]

/**
 * High-contrast medical green stats milestone strip supporting EN / HI / Hinglish.
 */
function StatsBannerSection() {
  const { pick } = useLanguage()

  return (
    <section className="bg-emerald-800 py-10 text-white shadow-lg sm:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((item, idx) => (
          <Reveal
            key={item.label.en}
            direction={idx % 2 === 0 ? 'left' : 'right'}
            delay={idx * 70}
          >
            <div className="h-full border border-emerald-600/50 bg-emerald-900/40 p-5 text-center shadow-md shadow-emerald-950/25">
              <p className="text-2xl font-extrabold text-white sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-200 sm:text-sm">
                {pick(item.label)}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default StatsBannerSection
