import { CheckCircle2, Compass, Eye, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const MISSION_DATA = {
  title: { en: 'Our Mission', hi: 'हमारा मिशन', hinglish: 'Hamara Mission' },
  text: {
    en: 'To deliver ethical, affordable, and transparent healthcare and genuine pharmacy services—combining experienced care, weekly verified medicine stock, and strict UP FSDA compliance for every family.',
    hi: 'हर परिवार को नैतिक, किफायती और पारदर्शी स्वास्थ्य सेवा तथा असली दवाएं प्रदान करना—साप्ताहिक सत्यापित स्टॉक और UP FSDA नियमों के पूर्ण पालन के साथ।',
    hinglish:
      'Har family ko sahi, affordable aur transparent healthcare aur asli dawaiyan dena—har hafte verified stock aur UP FSDA compliance ke saath.',
  },
  points: [
    {
      en: '100% genuine medicines sourced from authorized stockists',
      hi: 'अधिकृत स्टॉकिस्ट से 100% असली दवाएं',
      hinglish: 'Authorized stockists se 100% asli dawaiyan',
    },
    {
      en: 'Zero overcharging—every product sold at or below MRP',
      hi: 'MRP से ज़्यादा कोई शुल्क नहीं',
      hinglish: 'Zero overcharging—har dawa MRP ya usse kam par',
    },
    {
      en: 'Pharmacist-verified dispensing for safe dosage guidance',
      hi: 'सही खुराक मार्गदर्शन के लिए फार्मासिस्ट द्वारा सत्यापन',
      hinglish: 'Safe dosage guidance ke liye pharmacist supervision',
    },
  ],
}

const VISION_DATA = {
  title: { en: 'Our Vision', hi: 'हमारा विज़न', hinglish: 'Hamara Vision' },
  text: {
    en: 'To set the benchmark for transparent community healthcare in Uttar Pradesh where patients can verify drug licenses, check live weekly stock via QR code, and access care effortlessly.',
    hi: 'उत्तर प्रदेश में पारदर्शी स्वास्थ्य सेवा का मानक स्थापित करना, जहां ग्राहक QR कोड से ड्रग लाइसेंस और साप्ताहिक स्टॉक आसानी से जांच सकें।',
    hinglish:
      'Uttar Pradesh mein transparent healthcare ka benchmark banana jahan patients QR code se drug license aur weekly stock aasani se check kar sakein.',
  },
  points: [
    {
      en: 'Digital-first transparency at every pharmacy counter',
      hi: 'हर फार्मेसी काउंटर पर डिजिटल पारदर्शिता',
      hinglish: 'Har pharmacy counter par digital transparency',
    },
    {
      en: 'Accessible generic & branded care under one roof',
      hi: 'एक ही छत के नीचे जेनेरिक और ब्रांडेड दवाएं',
      hinglish: 'Ek hi jagah generic aur branded medicines',
    },
    {
      en: 'Trusted neighborhood health partner 24/7',
      hi: '24/7 विश्वसनीय स्वास्थ्य साथी',
      hinglish: '24/7 bharosemand health partner',
    },
  ],
}

const VALUES_DATA = [
  {
    title: {
      en: 'Regulatory Integrity',
      hi: 'नियमों का पूर्ण पालन',
      hinglish: 'Regulatory Integrity',
    },
    desc: {
      en: 'Full display of Form 20 & 21 drug licenses, pharmacist registration, and weekly stock.',
      hi: 'फॉर्म 20 व 21 ड्रग लाइसेंस, फार्मासिस्ट पंजीकरण और साप्ताहिक स्टॉक का पूरा प्रदर्शन।',
      hinglish: 'Form 20 & 21 licenses, pharmacist registration aur weekly stock ka clear display.',
    },
  },
  {
    title: {
      en: 'Cold-Chain Safety',
      hi: 'कोल्ड-चेन सुरक्षा',
      hinglish: 'Cold-Chain Safety',
    },
    desc: {
      en: 'Temperature-controlled storage for insulin, vaccines, and sensitive syrups.',
      hi: 'इंसुलिन, वैक्सीन और संवेदनशील सिरप के लिए तापमान नियंत्रित स्टोरेज।',
      hinglish: 'Insulin, vaccines aur syrups ke liye temperature-controlled storage.',
    },
  },
  {
    title: {
      en: 'MRP Transparency',
      hi: 'MRP पारदर्शिता',
      hinglish: 'MRP Transparency',
    },
    desc: {
      en: 'Clear printed MRP, fair pricing, and honest generic alternatives.',
      hi: 'स्पष्ट छपा हुआ MRP, उचित मूल्य और ईमानदार जेनेरिक विकल्प।',
      hinglish: 'Clear printed MRP, fair price aur sahi generic options.',
    },
  },
  {
    title: {
      en: 'No False Claims',
      hi: 'कोई भ्रामक दावा नहीं',
      hinglish: 'Koi Galat Claim Nahi',
    },
    desc: {
      en: 'Zero unapproved medical claims—only evidence-based clinical advice.',
      hi: 'कोई भी अनधिकृत चिकित्सा दावा नहीं—केवल प्रमाणित स्वास्थ्य सलाह।',
      hinglish: 'Koi unapproved medical claim nahi—sirf sahi clinical advice.',
    },
  },
]

/**
 * Dedicated Mission, Vision, and Core Values section supporting EN / HI / Hinglish.
 */
function MissionVisionSection() {
  const { copy, pick } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.purposeBadge}
            title={copy.sections.missionTitle}
            subtitle={copy.sections.missionSub}
            centered
          />
        </Reveal>

        {/* Mission & Vision Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal direction="left" delay={80}>
            <div className="h-full border border-emerald-200 bg-gradient-to-br from-emerald-50/90 to-white p-6 shadow-lg shadow-emerald-950/10 transition hover:shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center bg-emerald-600 text-white shadow-md">
                  <Compass className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {pick(MISSION_DATA.title)}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700">
                    {copy.ui.missionTag}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {pick(MISSION_DATA.text)}
              </p>
              <ul className="mt-5 space-y-2.5">
                {MISSION_DATA.points.map((pt) => (
                  <li
                    key={pt.en}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pick(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="right" delay={140}>
            <div className="h-full border border-emerald-800/20 bg-gradient-to-br from-emerald-800 to-emerald-950 p-6 text-white shadow-xl shadow-emerald-950/25 transition hover:shadow-2xl sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center bg-white text-emerald-800 shadow-md">
                  <Eye className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-white">
                    {pick(VISION_DATA.title)}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-200">
                    {copy.ui.visionTag}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {pick(VISION_DATA.text)}
              </p>
              <ul className="mt-5 space-y-2.5">
                {VISION_DATA.points.map((pt) => (
                  <li
                    key={pt.en}
                    className="flex items-start gap-2.5 text-sm text-emerald-50"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{pick(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Core Values Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES_DATA.map((val, idx) => (
            <Reveal
              key={val.title.en}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx * 70}
            >
              <div className="h-full border border-slate-200 bg-slate-50/70 p-5 shadow-md shadow-emerald-950/5 transition hover:border-emerald-200 hover:bg-emerald-50/40 hover:shadow-lg">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h4 className="mt-3 text-sm font-bold text-slate-900">
                  {pick(val.title)}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {pick(val.desc)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionVisionSection
