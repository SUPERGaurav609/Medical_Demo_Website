import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/useLanguage'
import { STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Redesigned 3-panel Bento Store Timings, Live Map, and Counter QR Compliance Hub.
 */
function StoreInfoQrSection() {
  const { copy } = useLanguage()
  const waHref = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello, I would like to inquire about medicine availability or store timings.',
  )}`

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.storeBadge}
            title={copy.sections.storeTitle}
            subtitle={copy.sections.storeSub}
          />
        </Reveal>

        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-12">
          {/* Panel 1: Dark Obsidian-Emerald Store Contact & Actions Hub */}
          <Reveal direction="left" delay={60} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-emerald-900/40 bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 p-6 text-white shadow-xl">
              <div>
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    <span className="h-2 w-2 animate-pulse bg-emerald-400" />
                    {copy.ui.pharmacyOpenLabel}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-500/15 text-emerald-300">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-emerald-200 uppercase">
                        {copy.ui.storeAddressTitle}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-100">
                        {STORE_INFO.premisesAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-500/15 text-emerald-300">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-emerald-200 uppercase">
                        {copy.ui.openingTimingsTitle}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-100">
                        {copy.nav.opdHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-500/15 text-emerald-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-emerald-200 uppercase">
                        {copy.ui.helplineLabel}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-100">
                        {STORE_INFO.phoneDisplay} • {STORE_INFO.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid gap-2.5 border-t border-emerald-500/20 pt-5 sm:grid-cols-2">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md transition hover:bg-emerald-400"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {copy.ui.callBtnPrefix} {STORE_INFO.phoneDisplay}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-emerald-400/40 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                  {copy.ui.whatsappBtn}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Panel 2: Live Google Map Preview Card */}
          <Reveal direction="up" delay={110} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5">
              <div>
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <MapPin className="h-4 w-4 text-emerald-600" />
                    Sector O, Aliganj, Lucknow
                  </span>
                  <span className="bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    226021
                  </span>
                </div>

                <div className="overflow-hidden border border-slate-200 bg-slate-100">
                  <iframe
                    title="Store Location Map - Sector O, Aliganj, Lucknow"
                    src={STORE_INFO.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0 lg:h-60"
                  />
                </div>
              </div>

              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {copy.ui.mapsBtn}
              </a>
            </div>
          </Reveal>

          {/* Panel 3: Counter QR Compliance Card */}
          <Reveal direction="right" delay={160} className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between border border-slate-200 border-t-4 border-t-emerald-600 bg-white p-5 text-center shadow-xl shadow-slate-900/5">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                  <ScanLine className="h-3.5 w-3.5 text-emerald-600" />
                  UP FSDA Counter QR
                </span>

                {/* Scanner Corner Frame */}
                <div className="relative mt-4 border-2 border-emerald-200 bg-slate-50 p-3 shadow-sm">
                  <span className="absolute -top-0.5 -left-0.5 h-3 w-3 border-t-2 border-l-2 border-emerald-600" />
                  <span className="absolute -top-0.5 -right-0.5 h-3 w-3 border-t-2 border-r-2 border-emerald-600" />
                  <span className="absolute -bottom-0.5 -left-0.5 h-3 w-3 border-b-2 border-l-2 border-emerald-600" />
                  <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 border-r-2 border-b-2 border-emerald-600" />
                  <img
                    src="/QR.png"
                    alt="Store Counter Compliance QR Code"
                    className="h-32 w-32 object-contain"
                  />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-900">
                  {copy.ui.qrTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {copy.ui.qrDesc}
                </p>
              </div>

              <Link
                to="/pharmacy#stock-list"
                className="mt-4 inline-flex w-full items-center justify-center bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                {copy.ui.qrLink}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default StoreInfoQrSection
