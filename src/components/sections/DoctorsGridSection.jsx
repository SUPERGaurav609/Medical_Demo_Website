import { useMemo, useState } from 'react'
import { CalendarCheck, Clock, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/useLanguage'
import { DOCTORS_LIST } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const SPECIALTIES = [
  'All',
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Gynecology',
  'Dermatology',
]

/**
 * Filterable specialist doctors directory section with sharp shadowed cards and left/right reveal.
 */
function DoctorsGridSection({ limit = 6, showFilters = true }) {
  const { copy } = useLanguage()
  const [specialty, setSpecialty] = useState('All')

  const doctors = useMemo(() => {
    const filtered =
      specialty === 'All'
        ? DOCTORS_LIST
        : DOCTORS_LIST.filter((d) => d.specialty === specialty)
    return filtered.slice(0, limit)
  }, [specialty, limit])

  return (
    <section className="border-t border-slate-100 bg-slate-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              badge="Qualified Specialists"
              title={copy.sections.doctorsTitle}
              subtitle={copy.sections.doctorsSub}
            />
            <Link
              to="/doctors"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              View All Specialists →
            </Link>
          </div>
        </Reveal>

        {showFilters && (
          <div className="mt-6 flex flex-wrap gap-2">
            {SPECIALTIES.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpecialty(sp)}
                className={`px-3.5 py-1.5 text-xs font-semibold shadow-xs transition ${
                  specialty === sp
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:text-emerald-700'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        )}

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc, idx) => {
            const initials = doc.name
              .replace('Dr. ', '')
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
            return (
              <Reveal
                key={doc.name}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 70}
              >
                <div className="flex h-full flex-col justify-between border border-emerald-100 bg-white p-6 shadow-md shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-xl">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-emerald-700 text-sm font-bold text-white shadow-sm">
                          {initials}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-slate-900">
                            {doc.name}
                          </h3>
                          <p className="text-xs font-semibold text-emerald-700">
                            {doc.specialty}
                          </p>
                        </div>
                      </div>
                      <span className="bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {doc.availability}
                      </span>
                    </div>

                    <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <Stethoscope className="h-3.5 w-3.5 text-emerald-600" />
                      {doc.qualification} • {doc.experience}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-emerald-600" />
                      {doc.timing}
                    </p>
                  </div>

                  <Link
                    to="/appointments"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-xs transition hover:bg-emerald-600 hover:text-white"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Consultation
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DoctorsGridSection
