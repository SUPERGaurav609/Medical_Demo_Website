import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Pill,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react'

const highlights = [
  { label: 'Specialist Doctors', value: '50+' },
  { label: 'Emergency Support', value: '24/7' },
  { label: 'Patients Cared', value: '15K+' },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-white to-white">
      {/* Subtle decorative medical green blurs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-100/70 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 w-72 h-72 rounded-full bg-emerald-50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
            <ShieldPlus className="w-4 h-4 text-emerald-600" />
            Trusted Healthcare & 24/7 Medical Support
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Modern Medical Care,{' '}
            <span className="text-emerald-600">Built Around You.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Experience compassionate healthcare with top specialists, digital
            diagnostics, and seamless online appointments—all in a clean,
            patient-first medical center.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all"
            >
              <CalendarCheck className="w-5 h-5" />
              Book Appointment
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-6 py-3.5 rounded-xl transition-all"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats Row */}
          <div className="pt-4 grid grid-cols-3 gap-6 max-w-lg border-t border-emerald-100">
            {highlights.map((item) => (
              <div key={item.label}>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Medical Visual Card */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-emerald-100 shadow-xl shadow-emerald-900/5 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    MediCare+ Digital Desk
                  </p>
                  <p className="text-xs text-emerald-600 font-semibold">
                    Doctors Available Now
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
                <Activity className="w-5 h-5 text-emerald-600" />
                <p className="text-sm font-semibold text-slate-900">
                  Health Checkups
                </p>
                <p className="text-xs text-slate-600">
                  Full body diagnostics & lab reports
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
                <Pill className="w-5 h-5 text-emerald-600" />
                <p className="text-sm font-semibold text-slate-900">
                  24/7 Pharmacy
                </p>
                <p className="text-xs text-slate-600">
                  Verified medicines & quick delivery
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-700 text-white p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-emerald-200 uppercase font-semibold tracking-wider">
                  Quick Guarantee
                </p>
                <p className="text-sm font-semibold mt-0.5">
                  Instant OPD & Video Consultation
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-200 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
