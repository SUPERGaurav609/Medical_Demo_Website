import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/useLanguage'
import { STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Store timings, Click-to-Call, WhatsApp, Map Directions, and Counter QR access with sharp shadows & reveal.
 */
function StoreInfoQrSection() {
  const { copy } = useLanguage()
  const waHref = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello MedCare+, I would like to inquire about medicine availability or OPD timings.',
  )}`

  return (
    <section className="border-t border-slate-100 bg-emerald-50/45 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Store Information & Counter QR"
            title={copy.sections.storeTitle}
            subtitle={copy.sections.storeSub}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Store Info & Quick Actions */}
          <Reveal direction="left" delay={80} className="lg:col-span-8">
            <div className="h-full border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-950/10 transition hover:shadow-xl sm:p-7">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-emerald-50 text-emerald-700 shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Licensed Store Address
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {STORE_INFO.premisesAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-emerald-50 text-emerald-700 shadow-xs">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Opening Timings
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {STORE_INFO.opdHours}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                      Pharmacy: {STORE_INFO.pharmacyHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-lg sm:text-sm"
                >
                  <Phone className="h-4 w-4" />
                  Call {STORE_INFO.phoneDisplay}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-100 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Order / Ask
                </a>
                <a
                  href={STORE_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4 text-emerald-600" />
                  Google Map Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Counter QR Verification Card */}
          <Reveal direction="right" delay={140} className="lg:col-span-4">
            <div className="flex h-full flex-col items-center justify-center border border-emerald-200 bg-white p-6 text-center shadow-lg shadow-emerald-950/10 transition hover:shadow-xl">
              <div className="border border-emerald-200 bg-white p-2 shadow-sm">
                <img
                  src="/QR.png"
                  alt="Store Counter Compliance QR Code"
                  className="h-32 w-32 object-contain"
                />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                Counter QR Compliance Access
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Displayed at store counter for instant access to Drug License,
                Pharmacist details &amp; weekly stock.
              </p>
              <Link
                to="/pharmacy"
                className="mt-3 text-xs font-semibold text-emerald-700 hover:underline"
              >
                Open Public Stock Portal →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default StoreInfoQrSection
