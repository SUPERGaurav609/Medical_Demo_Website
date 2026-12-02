import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Clock, MapPin, Menu, ShieldCheck, X } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'
import { NAV_LINKS } from '../data/navigation'

const LANG_OPTIONS = [
  { id: 'en', label: 'EN' },
  { id: 'hi', label: 'हिंदी' },
]

/**
 * Fixed top medical website navigation bar with EN / Hindi toggle.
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
      <div className="bg-emerald-700 text-[11px] text-emerald-50 sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6 sm:py-2 lg:px-8">
          <div className="flex shrink-0 items-center gap-x-4">
            <Link
              to="/pharmacy"
              className="inline-flex items-center gap-1 font-semibold hover:text-white"
            >
              <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-200 sm:h-3.5 sm:w-3.5" />
              <span className="sm:hidden">DL:</span>
              <span className="hidden sm:inline">
                {copy.nav.drugLicenseLabel}:
              </span>
              <span>{STORE_INFO.drugLicenseForm20}</span>
            </Link>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-emerald-200" />
              {copy.nav.opdHours}
            </span>
          </div>
          <a
            href={STORE_INFO.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-w-0 items-center gap-1 font-medium text-emerald-100 hover:text-white"
          >
            <MapPin className="h-3 w-3 shrink-0 text-emerald-200 sm:h-3.5 sm:w-3.5" />
            <span className="truncate sm:hidden">Aliganj, Lucknow</span>
            <span className="hidden truncate sm:inline">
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
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center"
          >
            <img
              src="/logo.png"
              alt="Brand Logo"
              className="h-10 w-auto object-contain sm:h-13"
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

          {/* Desktop Language Toggle */}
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
          <div className="absolute inset-x-0 top-full border-t border-b border-emerald-100 bg-white px-4 pt-3 pb-4 shadow-xl shadow-emerald-950/15 lg:hidden">
            {/* Mobile Language Switcher */}
            <div
              role="group"
              aria-label="Mobile Language Switcher"
              className="notranslate mb-3 grid grid-cols-2 gap-1 rounded-xl border border-emerald-200 bg-emerald-50/70 p-1"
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
