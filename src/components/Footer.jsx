import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldPlus } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'
import { NAV_LINKS } from '../data/navigation'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Medical website footer with deep medical green theme, centered phone layout, and multilingual links.
 */
function Footer() {
  const { copy } = useLanguage()

  const careItems = [
    { label: copy.ui.bookAppointment, to: '/appointments' },
    { label: copy.ui.stockListLink, to: '/pharmacy' },
    { label: copy.ui.contactDirectionsLink, to: '/contact' },
  ]

  return (
    <footer className="mt-auto border-t border-emerald-900/20 bg-emerald-950 text-emerald-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
          {/* Brand Column */}
          <div className="flex flex-col items-center sm:items-start">
            <Link
              to="/"
              className="inline-flex items-center bg-white px-4 py-2.5 shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-50"
            >
              <img
                src="/logo.png"
                alt="Brand Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-emerald-200/80">
              {copy.ui.footerDesc}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-900/80 px-3 py-1.5 text-xs font-medium text-emerald-200">
              <ShieldPlus className="h-4 w-4 text-emerald-400" />
              Form 20: {STORE_INFO.drugLicenseForm20}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              {copy.ui.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-emerald-200/85 transition hover:text-white"
                  >
                    {copy.nav[link.key] || link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Care Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              {copy.ui.patientCare}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {careItems.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-emerald-200/85 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              {copy.ui.contactUs}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-200/85">
              <li className="flex flex-col items-center gap-1.5 sm:flex-row sm:items-start sm:gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={STORE_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="max-w-xs hover:text-white sm:max-w-none"
                >
                  {STORE_INFO.premisesAddress}
                </a>
              </li>
              <li className="flex items-center justify-center gap-2.5 sm:justify-start">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href={STORE_INFO.phoneHref} className="hover:text-white">
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center justify-center gap-2.5 sm:justify-start">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{STORE_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-emerald-900 pt-6 text-center text-xs text-emerald-300/80 sm:flex-row sm:text-left">
          <p>
            © {CURRENT_YEAR} {copy.ui.allRightsBy}{' '}
            <a
              href="https://digicoders.in/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-emerald-400/70 underline-offset-4 transition hover:text-emerald-300"
            >
              Digicoder.in
            </a>
          </p>
          <p>Form 21: {STORE_INFO.drugLicenseForm21} • {copy.ui.weeklyUpdatedTag}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
