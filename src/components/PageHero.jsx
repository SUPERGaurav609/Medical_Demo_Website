import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Pill, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'
import Reveal from './Reveal'

/**
 * Reusable medical-green Hero section for all inner pages with multilingual support and View Stock / View Location buttons.
 */
function PageHero({
  pageKey,
  badge,
  title,
  highlight,
  description,
  image,
  imageAlt,
  imagePosition = 'object-top',
}) {
  const { copy } = useLanguage()
  const localized = pageKey ? copy.pageHeroes?.[pageKey] : null

  const resolvedBadge = localized?.badge || badge
  const resolvedTitle = localized?.title || title
  const resolvedHighlight = localized?.highlight || highlight
  const resolvedDesc = localized?.description || description

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 text-white shadow-lg">
      {/* Decorative soft green ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 bg-emerald-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 bg-emerald-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
        {/* Left Copy */}
        <Reveal direction="left" className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-emerald-400/30 bg-emerald-900/50 px-3 py-1.5 text-[11px] font-semibold text-emerald-100 shadow-sm backdrop-blur-xs sm:px-3.5 sm:text-xs">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{resolvedBadge}</span>
          </div>

          <h1 className="mt-3.5 text-[1.75rem] leading-[1.16] font-extrabold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {resolvedTitle}{' '}
            {resolvedHighlight && (
              <span className="text-emerald-200">{resolvedHighlight}</span>
            )}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base lg:text-lg">
            {resolvedDesc}
          </p>

          {/* Action Buttons: View Stock & View Location */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/pharmacy#stock-list"
              className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-50 hover:shadow-xl sm:w-auto"
            >
              <Pill className="h-4 w-4" />
              {copy.hero.viewStock}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={STORE_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 border border-emerald-300/40 bg-emerald-700/40 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/20 transition hover:bg-emerald-700/70 sm:w-auto"
            >
              <MapPin className="h-4 w-4" />
              {copy.hero.viewLocation}
            </a>
          </div>
        </Reveal>

        {/* Right HD Visual */}
        <Reveal direction="right" delay={120} className="lg:col-span-5">
          <div className="overflow-hidden border border-emerald-400/30 bg-emerald-900/40 p-2 shadow-2xl shadow-emerald-950/45">
            <img
              src={image}
              alt={imageAlt || resolvedTitle}
              className={`aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:h-[360px] ${imagePosition}`}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PageHero
