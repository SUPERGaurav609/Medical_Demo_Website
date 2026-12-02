import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Pill } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'

/**
 * Reusable inner-page Hero section matching the redesigned Home Hero
 * (obsidian-emerald gradient, architectural grid overlay, and framed right visual).
 */
function PageHero({
  pageKey,
  title,
  highlight,
  description,
  image,
  imageAlt,
  imagePosition = 'object-top',
}) {
  const { copy } = useLanguage()
  const localized = pageKey ? copy.pageHeroes?.[pageKey] : null

  const resolvedTitle = localized?.title || title
  const resolvedHighlight = localized?.highlight || highlight
  const resolvedDesc = localized?.description || description

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 text-white shadow-xl">
      {/* Modern subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:36px_36px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 bg-teal-400/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[540px] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="mb-4 h-1 w-16 bg-gradient-to-r from-emerald-400 to-teal-300" />

          <h1 className="text-[1.85rem] leading-[1.14] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.1]">
            {resolvedTitle}{' '}
            {resolvedHighlight && (
              <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                {resolvedHighlight}
              </span>
            )}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base lg:text-lg">
            {resolvedDesc}
          </p>

          {/* Action Buttons: View Stock & View Location */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/pharmacy#stock-list"
              className="inline-flex w-full items-center justify-center gap-2 bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-400 sm:w-auto"
            >
              <Pill className="h-4 w-4" />
              {copy.hero.viewStock}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={STORE_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 border border-emerald-400/40 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:border-emerald-300 hover:bg-white/10 sm:w-auto"
            >
              <MapPin className="h-4 w-4 text-emerald-300" />
              {copy.hero.viewLocation}
            </a>
          </div>
        </div>

        {/* Right Modern Framed Visual + Info Strip */}
        <div className="lg:col-span-5">
          <div className="border border-emerald-400/25 bg-slate-900/60 p-2.5 shadow-2xl shadow-black/40 backdrop-blur-xs">
            <div className="overflow-hidden">
              <img
                src={image}
                alt={imageAlt || resolvedTitle}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={`aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:h-[320px] ${imagePosition}`}
              />
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2 border-t border-emerald-500/20 pt-2.5 text-[11px] text-emerald-100 sm:grid-cols-12">
              <div className="flex items-center gap-1.5 bg-emerald-950/70 px-3 py-2 sm:col-span-8">
                <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="font-semibold">
                  {copy.ui.pharmacyOpenLabel}
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-950/70 px-3 py-2 sm:col-span-4">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="truncate font-semibold">
                  Sector O, Aliganj
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PageHero
