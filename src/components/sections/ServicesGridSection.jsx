import { Activity, ArrowRight, Clock, FlaskConical, Home, Pill, ShieldAlert, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/useLanguage'
import { SERVICES_LIST } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const ICONS = [Stethoscope, FlaskConical, Pill, Activity, Home, ShieldAlert]

/**
 * Responsive grid of clinical, diagnostic, and 24/7 pharmacy services with shadows and left/right reveal.
 */
function ServicesGridSection() {
  const { copy } = useLanguage()

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              badge="Healthcare Facilities"
              title={copy.sections.servicesTitle}
              subtitle={copy.sections.servicesSub}
            />
            <Link
              to="/appointments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Book a Service <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((srv, idx) => {
            const Icon = ICONS[idx % ICONS.length]
            return (
              <Reveal
                key={srv.title}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 70}
              >
                <div className="flex h-full flex-col justify-between border border-slate-200 bg-white p-6 shadow-md shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center bg-emerald-600 text-white shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        {srv.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-emerald-600" />
                      {srv.timing}
                    </span>
                    <Link
                      to="/appointments"
                      className="font-semibold text-emerald-700 hover:underline"
                    >
                      Book →
                    </Link>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesGridSection
