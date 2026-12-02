import { CheckCircle2, Compass, Eye, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { MISSION_VISION } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Dedicated Mission, Vision, and Core Values section with sharp cards, rich shadows, and left/right reveal.
 */
function MissionVisionSection() {
  const { lang, copy } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Purpose & Direction"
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
                    {lang === 'hi'
                      ? MISSION_VISION.mission.hiTitle
                      : MISSION_VISION.mission.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700">
                    Ethical Care &amp; Authentic Medicines
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {MISSION_VISION.mission.text}
              </p>
              <ul className="mt-5 space-y-2.5">
                {MISSION_VISION.mission.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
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
                    {lang === 'hi'
                      ? MISSION_VISION.vision.hiTitle
                      : MISSION_VISION.vision.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-200">
                    Transparent Community Healthcare
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {MISSION_VISION.vision.text}
              </p>
              <ul className="mt-5 space-y-2.5">
                {MISSION_VISION.vision.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-emerald-50"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Core Values Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MISSION_VISION.values.map((val, idx) => (
            <Reveal
              key={val.title}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx * 70}
            >
              <div className="h-full border border-slate-200 bg-slate-50/70 p-5 shadow-md shadow-emerald-950/5 transition hover:border-emerald-200 hover:bg-emerald-50/40 hover:shadow-lg">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h4 className="mt-3 text-sm font-bold text-slate-900">
                  {val.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {val.desc}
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
