import { Link } from 'react-router-dom'
import { ArrowLeft, Stethoscope } from 'lucide-react'

export default function PageHelloPlaceholder({ pageName, description }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto text-center bg-emerald-50/60 border border-emerald-100 rounded-3xl p-10 sm:p-14 shadow-sm">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-sm">
          <Stethoscope className="w-7 h-7" />
        </div>

        <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
          {pageName}
        </span>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-3">
          Hello
        </h1>

        <p className="text-slate-600 text-base sm:text-lg max-w-md mx-auto mb-8">
          {description}
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
