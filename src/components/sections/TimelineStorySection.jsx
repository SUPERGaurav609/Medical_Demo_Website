import { Calendar, CheckCircle2, Sparkles } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const MILESTONES = [
  {
    year: '2016',
    title: 'Foundation in Lucknow',
    desc: 'Started as a neighborhood outpatient clinic and licensed retail dispensary focused on honest pricing.',
  },
  {
    year: '2020',
    title: '24/7 Diagnostics & Pharmacy',
    desc: 'Expanded into a round-the-clock licensed pharmacy with automated cold-chain storage and pathology lab.',
  },
  {
    year: '2024',
    title: 'Multi-Specialty OPD Wing',
    desc: 'Onboarded 50+ experienced doctors across Cardiology, Pediatrics, Gynecology, and Orthopedics.',
  },
  {
    year: '2026',
    title: 'UP FSDA Digital Transparency',
    desc: 'Launched public weekly medicine stock, Form 20/21 license portal, and instant counter QR access.',
  },
]

/**
 * Our Story and Healthcare Evolution timeline section with sharp shadowed cards and left/right reveal.
 */
function TimelineStorySection() {
  return (
    <section className="border-t border-slate-100 bg-emerald-50/35 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionHeading
              badge="Our Story"
              title="A Decade of Honest Medical & Pharmacy Care"
              subtitle="We built MedCare+ around a simple promise: patients deserve qualified doctors, genuine medicines at fair MRP, and complete regulatory transparency."
            />

            <div className="mt-6 space-y-3 border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/10">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                Why Families Trust MedCare+
              </div>
              {[
                'Direct procurement from authorized pharma distributors',
                'Dedicated generic & branded options with clear salt info',
                'Seamless OPD + lab + pharmacy coordination under one roof',
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{line}</span>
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
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {m.desc}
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
