import { useState } from 'react'
import { CalendarCheck, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { DOCTORS_LIST, SERVICES_LIST } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Interactive OPD and Diagnostic Appointment request form with sharp corners, shadows, and reveal.
 */
function AppointmentBookingSection() {
  const { copy } = useLanguage()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    department: DOCTORS_LIST[0].specialty,
    service: SERVICES_LIST[0].title,
    date: '',
    slot: 'Morning (9:00 AM - 12:00 PM)',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionHeading
              badge="OPD & Lab Slot"
              title={copy.sections.bookingTitle}
              subtitle={copy.sections.bookingSub}
            />
            <div className="mt-6 space-y-3 border border-emerald-100 bg-emerald-50/50 p-5 text-xs text-slate-700 shadow-md shadow-emerald-950/10">
              <p className="font-bold text-emerald-900">
                What happens after booking?
              </p>
              <p>• Our reception confirms your token &amp; doctor timing via SMS/Call.</p>
              <p>• Carry previous reports or prescriptions if visiting for follow-up.</p>
              <p>• Lab tests &amp; medicine pickup are available in the same complex.</p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="lg:col-span-7">
            {submitted ? (
              <div className="border border-emerald-200 bg-emerald-50 p-8 text-center shadow-lg shadow-emerald-950/10">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  Appointment Request Received
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you, <span className="font-semibold">{form.patientName || 'Patient'}</span>! Our OPD desk will call{' '}
                  <span className="font-semibold">{form.phone || 'you'}</span> shortly to confirm your{' '}
                  <span className="font-semibold">{form.department}</span> slot.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-700"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid gap-4 border border-slate-200 bg-white p-6 shadow-lg shadow-emerald-950/10 sm:grid-cols-2 sm:p-8"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Patient Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.patientName}
                    onChange={(e) =>
                      setForm({ ...form, patientName: e.target.value })
                    }
                    placeholder="e.g. Rahul Verma"
                    className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mobile Number
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Department / Specialty
                  </label>
                  <select
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  >
                    {DOCTORS_LIST.map((d) => (
                      <option key={d.specialty} value={d.specialty}>
                        {d.specialty} ({d.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Service Type
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                    className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Preferred Time Slot
                  </label>
                  <select
                    value={form.slot}
                    onChange={(e) => setForm({ ...form, slot: e.target.value })}
                    className="mt-1.5 w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  >
                    <option>Morning (9:00 AM - 12:00 PM)</option>
                    <option>Afternoon (12:00 PM - 4:00 PM)</option>
                    <option>Evening (4:00 PM - 8:30 PM)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-lg"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default AppointmentBookingSection
