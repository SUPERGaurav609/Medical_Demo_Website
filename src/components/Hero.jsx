import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, ShieldCheck } from 'lucide-react'
import heroHomeImg from '../assets/hero-home.jpg'
import { useLanguage } from '../context/useLanguage'
import Reveal from './Reveal'

/**
 * Home page hero section with uniform green height, sharp edges, rich shadow, and smooth left/right reveal.
 */
function Hero() {
  const { copy } = useLanguage()

  const stats = [
    { value: '50+', label: copy.hero.statsDoctors },
    { value: '24/7', label: copy.hero.statsEmergency },
    { value: '15k+', label: copy.hero.statsPatients },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 text-white shadow-lg">
      {/* Soft medical green decorative background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 bg-emerald-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 bg-emerald-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
        {/* Left Copy */}
        <Reveal direction="left" className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-emerald-400/30 bg-emerald-900/50 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 shadow-sm backdrop-blur-xs">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{copy.hero.homeBadge}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {copy.hero.homeTitle}{' '}
            <span className="text-emerald-200">{copy.hero.homeHighlight}</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base lg:text-lg">
            {copy.hero.homeDesc}
          </p>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/appointments"
              className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-50 hover:shadow-xl sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              {copy.hero.bookBtn}
            </Link>
            <Link
              to="/services"
              className="inline-flex w-full items-center justify-center gap-2 border border-emerald-300/40 bg-emerald-700/40 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/20 transition hover:bg-emerald-700/70 sm:w-auto"
            >
              {copy.hero.exploreBtn}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Quick Trust Stats */}
          <div className="mt-7 grid max-w-lg grid-cols-3 gap-4 border-t border-emerald-600/50 pt-6 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-emerald-200 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Right HD Visual */}
        <Reveal direction="right" delay={120} className="lg:col-span-5">
          <div className="overflow-hidden border border-emerald-400/30 bg-emerald-900/40 p-2 shadow-2xl shadow-emerald-950/45">
            <img
              src={heroHomeImg}
              alt="Doctor smiling inside a modern medical clinic and pharmacy"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:h-[360px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
