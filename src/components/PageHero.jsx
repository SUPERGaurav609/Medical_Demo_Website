import { Link } from 'react-router-dom'
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'

/**
 * Reusable medical-green Hero section for all inner pages with sharp corners, rich shadow, and left/right reveal.
 */
function PageHero({
  badge,
  title,
  highlight,
  description,
  image,
  imageAlt,
  primaryAction = { label: 'Call Now', href: 'tel:+919140967607' },
  secondaryAction = { label: 'Back to Home', to: '/' },
  highlights = [],
}) {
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

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
        {/* Left Copy */}
        <Reveal direction="left" className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-emerald-400/30 bg-emerald-900/50 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 shadow-sm backdrop-blur-xs">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{badge}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}{' '}
            {highlight && (
              <span className="text-emerald-200">{highlight}</span>
            )}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base lg:text-lg">
            {description}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {primaryAction.href ? (
              <a
                href={primaryAction.href}
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-50 hover:shadow-xl sm:w-auto"
              >
                <Phone className="h-4 w-4" />
                {primaryAction.label}
              </a>
            ) : (
              <Link
                to={primaryAction.to}
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-50 hover:shadow-xl sm:w-auto"
              >
                {primaryAction.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            {secondaryAction && (
              <Link
                to={secondaryAction.to}
                className="inline-flex w-full items-center justify-center gap-2 border border-emerald-300/40 bg-emerald-700/40 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/20 transition hover:bg-emerald-700/70 sm:w-auto"
              >
                {secondaryAction.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* Compact Key Highlights Row */}
          {highlights.length > 0 && (
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-emerald-600/50 pt-5 sm:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 border border-emerald-400/20 bg-emerald-900/40 px-3 py-2.5 shadow-sm"
                  >
                    {Icon && (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-emerald-700 shadow-xs">
                        <Icon className="h-4 w-4" />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-emerald-200/85">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Reveal>

        {/* Right HD Visual */}
        <Reveal direction="right" delay={120} className="lg:col-span-5">
          <div className="overflow-hidden border border-emerald-400/30 bg-emerald-900/40 p-2 shadow-2xl shadow-emerald-950/45">
            <img
              src={image}
              alt={imageAlt || title}
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:h-[360px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PageHero
