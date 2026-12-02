import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'
import { NAV_LINKS } from '../data/navigation'

const LANG_OPTIONS = [
  { id: 'en', label: 'EN' },
  { id: 'hi', label: 'हिंदी' },
  { id: 'hinglish', label: 'Hinglish' },
]

/**
 * Fixed top medical website navigation bar with Hindi/Hinglish toggle and Call Now CTA.
 */
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(104)
  const headerRef = useRef(null)
  const { lang, setLang, copy } = useLanguage()

  useEffect(() => {
    const el = headerRef.current
    if (!el) return undefined

    const updateHeight = () => setHeaderHeight(el.getBoundingClientRect().height)
    updateHeight()

    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(updateHeight)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const getLinkClass = ({ isActive }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700'
    }`

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md"
      >
      {/* Top medical info strip */}
      <div className="bg-emerald-700 text-xs text-emerald-50">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-200" />
              {copy.nav.emergency}: {STORE_INFO.phoneDisplay}
            </a>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-emerald-200" />
              {copy.nav.opdHours}
            </span>
          </div>
          <a
            href={STORE_INFO.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-emerald-100 hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
            <span className="truncate max-w-[260px] sm:max-w-none">
              {STORE_INFO.premisesAddress}
            </span>
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-emerald-100 shadow-md shadow-emerald-950/5"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center"
          >
            <img
              src="/logo.png"
              alt="Brand Logo"
              className="h-11 w-auto object-contain sm:h-13"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={getLinkClass}
              >
                {copy.nav[item.key] || item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Language Toggle + Call Now CTA */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <div
              role="group"
              aria-label="Language Switcher"
              className="notranslate inline-flex items-center rounded-xl border border-emerald-200 bg-emerald-50/70 p-0.5"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    lang === opt.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-emerald-800 hover:bg-emerald-100/80'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              href="tel:+919140967607"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Phone className="h-4 w-4" />
              {copy.nav.callNow}
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-emerald-200 p-2 text-emerald-700 transition hover:bg-emerald-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-emerald-100 bg-white px-4 pt-3 pb-4 lg:hidden">
            {/* Mobile Language Switcher */}
            <div
              role="group"
              aria-label="Mobile Language Switcher"
              className="notranslate mb-3 grid grid-cols-3 gap-1 rounded-xl border border-emerald-200 bg-emerald-50/70 p-1"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                    lang === opt.id
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-emerald-800 hover:bg-emerald-100/80'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={getLinkClass}
                >
                  {copy.nav[item.key] || item.label}
                </NavLink>
              ))}
              <a
                href="tel:+919140967607"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <Phone className="h-4 w-4" />
                {copy.nav.callNow}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
      <div style={{ height: `${headerHeight}px` }} aria-hidden="true" />
    </>
  )
}

export default Navbar
