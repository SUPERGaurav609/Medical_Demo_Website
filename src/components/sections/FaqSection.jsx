import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const LOCALIZED_FAQS = [
  {
    q: {
      en: 'How often is the medicine price and stock list updated?',
      hi: 'दवा मूल्य और स्टॉक सूची कितनी बार अपडेट की जाती है?',
      hinglish: 'Dava price aur stock list kitni baar update hoti hai?',
    },
    a: {
      en: 'As per UP FSDA directions, our medicine stock and price list is reviewed and updated every week. You can also check availability directly via WhatsApp or phone before visiting.',
      hi: 'UP FSDA के निर्देशानुसार हमारी दवा स्टॉक और मूल्य सूची हर हफ्ते अपडेट की जाती है। आने से पहले आप WhatsApp या कॉल से भी उपलब्धता पूछ सकते हैं।',
      hinglish:
        'UP FSDA guidelines ke hisab se hamari medicine stock aur price list har hafte update hoti hai. Aane se pehle aap WhatsApp ya phone par bhi puchh sakte hain.',
    },
  },
  {
    q: {
      en: 'Are prescription medicines sold without a doctor prescription?',
      hi: 'क्या बिना डॉक्टर के प्रिस्क्रिप्शन के प्रिस्क्रिप्शन दवाएं मिलती हैं?',
      hinglish: 'Kya bina doctor prescription ke Rx dawaiyan milti hain?',
    },
    a: {
      en: 'No. Schedule H, H1, and X prescription medicines are dispensed strictly against a valid registered medical practitioner prescription, verified by our registered pharmacist.',
      hi: 'नहीं। शेड्यूल H, H1 और X प्रिस्क्रिप्शन दवाएं केवल डॉक्टर के वैध प्रिस्क्रिप्शन और रजिस्टर्ड फार्मासिस्ट के सत्यापन के बाद ही दी जाती हैं।',
      hinglish:
        'Nahi. Schedule H, H1 aur X dawaiyan sirf valid doctor prescription aur registered pharmacist verification ke baad hi di jaati hain.',
    },
  },
  {
    q: {
      en: 'How can I verify your Drug License and Registered Pharmacist?',
      hi: 'आपका ड्रग लाइसेंस और रजिस्टर्ड फार्मासिस्ट विवरण कैसे जांचें?',
      hinglish: 'Aapka Drug License aur Registered Pharmacist kaise verify karein?',
    },
    a: {
      en: 'Our Retail Drug License numbers (Form 20 & Form 21), licensed premises address, and Registered Pharmacist details are displayed openly on our Home, About, and Pharmacy pages as well as via our store counter QR code.',
      hi: 'हमारे रिटेल ड्रग लाइसेंस नंबर (फॉर्म 20 व 21), स्टोर का पता और रजिस्टर्ड फार्मासिस्ट विवरण होम, अबाउट और फार्मेसी पेज तथा स्टोर काउंटर QR कोड पर उपलब्ध हैं।',
      hinglish:
        'Hamare Form 20 & 21 drug license numbers, store address aur pharmacist details Home, About aur Pharmacy pages par aur store counter QR code par uplabdh hain.',
    },
  },
  {
    q: {
      en: 'Do you charge more than MRP on emergency or night medicines?',
      hi: 'क्या रात या आपातकालीन समय में MRP से ज़्यादा कीमत ली जाती है?',
      hinglish: 'Kya night ya emergency mein MRP se zyada charge lagta hai?',
    },
    a: {
      en: 'Never. Every medicine, medical device, and wellness item is billed strictly at or below the printed MRP, with a GST invoice provided.',
      hi: 'बिल्कुल नहीं। हर दवा, मेडिकल डिवाइस और वेलनेस उत्पाद पर छपे हुए MRP या उससे कम पर ही बिल बनाया जाता है।',
      hinglish:
        'Bilkul nahi. Har dawa, device aur wellness product printed MRP ya usse kam par hi bill hota hai.',
    },
  },
  {
    q: {
      en: 'How do I check medicine availability or reach the store?',
      hi: 'दवा की उपलब्धता कैसे जांचें या स्टोर तक कैसे पहुंचें?',
      hinglish: 'Medicine availability kaise check karein ya store par kaise aayein?',
    },
    a: {
      en: 'You can search any medicine in our Price & Stock list, message us on WhatsApp, call +91 9140967607, or click View Location to open our Sector O, Aliganj, Lucknow address in Google Maps.',
      hi: 'आप हमारी प्राइस और स्टॉक सूची में दवा खोज सकते हैं, WhatsApp या +91 9140967607 पर कॉल कर सकते हैं, या लोकेशन देखें बटन से Google Maps पर दिशा प्राप्त कर सकते हैं।',
      hinglish:
        'Aap hamari Price & Stock list mein search kar sakte hain, WhatsApp ya +91 9140967607 par call kar sakte hain, ya View Location par click karke Google Maps khol sakte hain.',
    },
  },
]

/**
 * Interactive FAQ accordion supporting EN / HI / Hinglish.
 */
function FaqSection() {
  const { copy, pick } = useLanguage()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.faqBadge}
            title={copy.sections.faqTitle}
            subtitle={copy.sections.faqSub}
            centered
          />
        </Reveal>

        <div className="mt-8 space-y-3">
          {LOCALIZED_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Reveal
                key={item.q.en}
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
                    <span>{pick(item.q)}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-600 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-emerald-50/35 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {pick(item.a)}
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
