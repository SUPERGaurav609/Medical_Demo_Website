import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarCheck } from 'lucide-react'

/**
 * Reusable placeholder section for medical pages showing "Hello" as requested.
 */
function PageHello({ pageName, badge = 'Medical Portal' }) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="rounded-3xl border border-emerald-100 bg-emerald-50/50 px-6 py-12 shadow-sm sm:px-12">
          <span className="inline-block rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-semibold text-emerald-700">
            {badge} • {pageName}
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Hello
          </h2>

          <p className="mt-3 text-base text-slate-600">
            Welcome to the <span className="font-semibold text-emerald-700">{pageName}</span> page.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PageHello
