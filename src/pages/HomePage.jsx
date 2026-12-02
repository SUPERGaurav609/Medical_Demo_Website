import HeroSection from '../components/HeroSection'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-emerald-100">
        <div className="max-w-4xl mx-auto text-center bg-emerald-50/60 border border-emerald-100 rounded-2xl p-8">
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-3">
            Home Page
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">Hello</h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Welcome to MediCare+ — Use the navigation bar above to explore all
            medical pages.
          </p>
        </div>
      </section>
    </div>
  )
}
