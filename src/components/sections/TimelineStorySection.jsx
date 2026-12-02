import { Calendar, CheckCircle2, Sparkles } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const TRUST_POINTS = [
  {
    en: 'Direct procurement from authorized pharma distributors',
    hi: 'अधिकृत फार्मा वितरकों से सीधी दवा खरीद',
    hinglish: 'Authorized pharma distributors se seedhi kharid',
  },
  {
    en: 'Dedicated generic & branded options with clear salt info',
    hi: 'स्पष्ट सॉल्ट जानकारी के साथ जेनेरिक और ब्रांडेड विकल्प',
    hinglish: 'Clear salt info ke saath generic aur branded options',
  },
  {
    en: 'Seamless OPD + lab + pharmacy coordination under one roof',
    hi: 'एक ही छत के नीचे OPD, लैब और फार्मेसी की सुविधा',
    hinglish: 'Ek hi jagah par OPD, lab aur pharmacy ki suvidha',
  },
]

const MILESTONES = [
  {
    year: '2016',
    title: {
      en: 'Foundation in Lucknow',
      hi: 'लखनऊ में स्थापना',
      hinglish: 'Lucknow Mein Shuruat',
    },
    desc: {
      en: 'Started as a neighborhood outpatient clinic and licensed retail dispensary focused on honest pricing.',
      hi: 'सही कीमत और भरोसे के साथ एक स्थानीय क्लिनिक और लाइसेंस प्राप्त डिस्पेंसरी के रूप में शुरुआत।',
      hinglish: 'Sahi price aur bharose ke saath local clinic aur licensed dispensary ki shuruat.',
    },
  },
  {
    year: '2020',
    title: {
      en: '24/7 Diagnostics & Pharmacy',
      hi: '24/7 डायग्नोस्टिक्स और फार्मेसी',
      hinglish: '24/7 Diagnostics aur Pharmacy',
    },
    desc: {
      en: 'Expanded into a round-the-clock licensed pharmacy with automated cold-chain storage and pathology lab.',
      hi: 'कोल्ड-चेन स्टोरेज और पैथोलॉजी लैब के साथ 24 घंटे खुली रहने वाली लाइसेंस प्राप्त फार्मेसी का विस्तार।',
      hinglish: 'Cold-chain storage aur pathology lab ke saath 24/7 licensed pharmacy ka vistar.',
    },
  },
  {
    year: '2024',
    title: {
      en: 'Multi-Specialty OPD Wing',
      hi: 'मल्टी-स्पेशलिटी OPD विंग',
      hinglish: 'Multi-Specialty OPD Wing',
    },
    desc: {
      en: 'Onboarded 50+ experienced doctors across Cardiology, Pediatrics, Gynecology, and Orthopedics.',
      hi: 'हृदय रोग, बाल रोग, स्त्री रोग और हड्डी रोग में अनुभवी विशेषज्ञों की टीम।',
      hinglish: 'Cardiology, Pediatrics, Gynecology aur Orthopedics mein experienced team.',
    },
  },
  {
    year: '2026',
    title: {
      en: 'UP FSDA Digital Transparency',
      hi: 'UP FSDA डिजिटल पारदर्शिता',
      hinglish: 'UP FSDA Digital Transparency',
    },
    desc: {
      en: 'Launched public weekly medicine stock, Form 20/21 license portal, and instant counter QR access.',
      hi: 'साप्ताहिक दवा स्टॉक, फॉर्म 20/21 लाइसेंस पोर्टल और काउंटर QR सुविधा की शुरुआत।',
      hinglish: 'Har hafte updated stock, Form 20/21 license portal aur counter QR access launch kiya.',
    },
  },
]

/**
 * Our Story and Healthcare Evolution timeline section supporting EN / HI / Hinglish.
 */
function TimelineStorySection() {
  const { copy, pick } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-emerald-50/35 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionHeading
              badge={copy.ui.storyBadge}
              title={copy.ui.storyTitle}
              subtitle={copy.ui.storySubtitle}
            />

            <div className="mt-6 space-y-3 border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/10">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                {copy.ui.whyTrustTitle}
              </div>
              {TRUST_POINTS.map((line) => (
                <div
                  key={line.en}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{pick(line)}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {MILESTONES.map((m, idx) => (
              <Reveal
                key={m.year}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 70}
              >
                <div className="h-full border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/10 transition hover:shadow-xl">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    <Calendar className="h-3.5 w-3.5" />
                    {m.year}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {pick(m.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pick(m.desc)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelineStorySection
