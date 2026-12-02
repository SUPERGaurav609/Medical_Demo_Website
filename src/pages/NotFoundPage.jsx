import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="py-24 px-4 text-center bg-white">
      <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
        404 Error
      </p>
      <h1 className="text-4xl font-extrabold text-slate-900 mt-2 mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-600 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
      >
        Go Back Home
      </Link>
    </section>
  )
}
