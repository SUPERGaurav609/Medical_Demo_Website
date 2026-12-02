import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldPlus } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { STORE_INFO } from '../data/medicalData'
import { CARE_LINKS, NAV_LINKS } from '../data/navigation'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Medical website footer with deep medical green theme, UP FSDA details, and multilingual nav links.
 */
function Footer() {
  const { copy } = useLanguage()

  return (
    <footer className="mt-auto border-t border-emerald-900/20 bg-emerald-950 text-emerald-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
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
              Delivering reliable healthcare, diagnostic precision, and UP FSDA
              compliant retail pharmacy care 24/7.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-900/80 px-3 py-1.5 text-xs font-medium text-emerald-200">
              <ShieldPlus className="h-4 w-4 text-emerald-400" />
              Form 20: {STORE_INFO.drugLicenseForm20}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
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
              Patient Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CARE_LINKS.map((link) => (
                <li key={link.label}>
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
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={STORE_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {STORE_INFO.premisesAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href={STORE_INFO.phoneHref} className="hover:text-white">
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{STORE_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-emerald-900 pt-6 text-xs text-emerald-300/80 sm:flex-row">
          <p>© {CURRENT_YEAR} {STORE_INFO.brandName}. All rights reserved.</p>
          <p>Form 21: {STORE_INFO.drugLicenseForm21} • Weekly Stock Updated</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
