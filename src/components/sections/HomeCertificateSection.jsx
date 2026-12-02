import { useState } from 'react'
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  Eye,
  FileBadge2,
  MapPin,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { PHARMACIST_INFO, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const CERT_PLEDGES = [
  {
    en: '100% Genuine Stockist Sourced',
    hi: '100% असली और अधिकृत वितरक से दवाएं',
    hinglish: '100% Asli Stockist Se Sourced Dawaiyan',
  },
  {
    en: 'Strict MRP Billing Guarantee',
    hi: 'सख्त MRP बिलिंग गारंटी',
    hinglish: 'Strict MRP Billing Guarantee',
  },
  {
    en: 'Cold-Chain Temperature Logged',
    hi: 'कोल्ड-चेन तापमान निगरानी सक्रिय',
    hinglish: 'Cold-Chain Temperature Logged',
  },
  {
    en: 'Weekly Updated Stock List',
    hi: 'साप्ताहिक अपडेटेड स्टॉक सूची',
    hinglish: 'Har Hafte Updated Stock List',
  },
]

/**
 * Home page certificate showcase displaying the official Drug License certificate in EN / HI / Hinglish.
 */
function HomeCertificateSection() {
  const { copy, pick } = useLanguage()
  const [zoomOpen, setZoomOpen] = useState(false)

  return (
    <section className="border-t border-slate-100 bg-slate-50/70 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.certBadge}
            title={copy.sections.certTitle}
            subtitle={copy.sections.certSub}
          />
        </Reveal>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Uploaded Official Certificate Preview */}
          <Reveal direction="left" delay={80} className="lg:col-span-6">
            <div className="border-2 border-emerald-200 bg-white p-3 shadow-xl shadow-emerald-950/10 transition hover:border-emerald-400 sm:p-4">
              <div className="mb-3 flex items-center justify-between border-b border-emerald-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <FileBadge2 className="h-4 w-4 text-emerald-700" />
                  <span className="text-xs font-bold tracking-wide text-emerald-900 uppercase">
                    {copy.ui.certFrameTitle}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {copy.ui.certVerified}
                </span>
              </div>

              <div className="overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src="/certificates/drug-license-certificate.png"
                  alt="Official Pharmacy Drug License Certificate"
                  className="mx-auto max-h-[430px] w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-slate-500">
                  {copy.ui.certFooterNote}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {copy.ui.viewFullSize}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Compliance Highlights */}
          <Reveal direction="right" delay={140} className="lg:col-span-6">
            <div className="border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-950/10 sm:p-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                {copy.ui.certRightBadge}
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {copy.ui.certRightTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {copy.ui.certRightDesc}
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                <p className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="text-slate-900">Form 20 &amp; 21:</strong>{' '}
                    {STORE_INFO.drugLicenseForm20} / {STORE_INFO.drugLicenseForm21}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="text-slate-900">Pharmacist:</strong>{' '}
                    {PHARMACIST_INFO.name} ({PHARMACIST_INFO.registrationNo})
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="text-slate-900">
                      {copy.ui.premisesLabel}
                    </strong>{' '}
                    {STORE_INFO.premisesAddress}
                  </span>
                </p>
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {CERT_PLEDGES.map((item) => (
                  <div
                    key={item.en}
                    className="flex items-center gap-2 border border-emerald-100 bg-emerald-50/40 px-3 py-2 text-xs font-semibold text-emerald-900"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{pick(item)}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-Screen Certificate Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Drug License Certificate Full Preview"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border-4 border-emerald-700 bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
              <p className="text-sm font-bold text-slate-900">
                {copy.ui.certFrameTitle}
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close certificate preview"
                className="bg-emerald-700 p-1.5 text-white hover:bg-emerald-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src="/certificates/drug-license-certificate.png"
              alt="Official Pharmacy Drug License Certificate Full View"
              className="mx-auto w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default HomeCertificateSection
