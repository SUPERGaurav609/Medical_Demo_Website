import { useState } from 'react'
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  Eye,
  FileBadge2,
  MapPin,
  Printer,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { PHARMACY_CERTIFICATES } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Interactive Indian Retail Pharmacy statutory certificate showcase (Form 20, Form 21,
 * Registered Pharmacist, and UP FSDA Public Compliance) with full-screen inspect modal.
 */
function CertificatesSection() {
  const { lang, copy } = useLanguage()
  const [activeCert, setActiveCert] = useState(null)

  return (
    <section className="border-t border-slate-100 bg-slate-50/70 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Official Pharmacy Disclosures"
            title={copy.sections.certTitle}
            subtitle={copy.sections.certSub}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {PHARMACY_CERTIFICATES.map((cert, idx) => (
            <Reveal
              key={cert.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 2) * 80}
            >
              <article className="flex h-full flex-col justify-between border-2 border-emerald-200 bg-white shadow-lg shadow-emerald-950/10 transition hover:border-emerald-400 hover:shadow-xl">
                <div>
                  {/* Certificate Statutory Top Header */}
                  <div className="flex items-start justify-between gap-3 border-b border-emerald-200 bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 px-5 py-4 text-white">
                    <div className="flex items-start gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-emerald-800 shadow-sm">
                        <FileBadge2 className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="inline-block bg-emerald-950/50 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-200 uppercase">
                          {cert.formTag}
                        </span>
                        <h3 className="mt-1 text-base font-extrabold text-white sm:text-lg">
                          {lang === 'hi' ? cert.hiTitle : cert.title}
                        </h3>
                        <p className="text-[11px] text-emerald-100/90">
                          {cert.act}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 shadow-xs">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>

                  {/* Certificate Preview Image */}
                  <div className="border-b border-emerald-100 bg-slate-50 p-4">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full border border-emerald-200 bg-white object-contain shadow-md"
                    />
                  </div>

                  {/* Certificate Body Fields */}
                  <div className="space-y-4 p-5 sm:p-6">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="border border-emerald-100 bg-emerald-50/50 p-3">
                        <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                          License / Reg. Number
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-emerald-900">
                          {cert.licenseNumber}
                        </p>
                      </div>
                      <div className="border border-slate-200 bg-slate-50/70 p-3">
                        <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                          Status &amp; Issued
                        </p>
                        <p className="mt-1 text-xs font-bold text-slate-800">
                          {cert.issuedDate} • {cert.validity}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 border border-slate-100 bg-slate-50/40 p-3.5 text-xs text-slate-700">
                      <p className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <strong className="text-slate-900">Authority:</strong>{' '}
                          {cert.authority}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <strong className="text-slate-900">Licensee:</strong>{' '}
                          {cert.licensee}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <strong className="text-slate-900">
                            Qualified Pharmacist:
                          </strong>{' '}
                          {cert.pharmacistInCharge}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <strong className="text-slate-900">Premises:</strong>{' '}
                          {cert.premises}
                        </span>
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      {cert.scope}
                    </p>
                  </div>
                </div>

                {/* Certificate Footer + QR Stamp + Inspect Action */}
                <div className="flex items-center justify-between gap-4 border-t border-emerald-100 bg-emerald-50/35 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/QR.png"
                      alt="QR Verification Stamp"
                      className="h-10 w-10 border border-emerald-200 bg-white p-0.5 object-contain"
                    />
                    <span className="text-[11px] font-semibold text-emerald-900">
                      UP FSDA Public Display Record
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1.5 bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-800"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-Screen Certificate Modal Preview */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border-4 border-emerald-800 bg-white shadow-2xl">
            {/* Modal Official Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-emerald-700 bg-emerald-900 px-6 py-5 text-white">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-emerald-200 uppercase">
                  {activeCert.formTag} • {activeCert.act}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-white">
                  {activeCert.title}
                </h3>
                <p className="mt-0.5 text-xs text-emerald-100">
                  {activeCert.authority}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="bg-emerald-800 p-2 text-white transition hover:bg-emerald-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Certificate Details */}
            <div className="space-y-5 p-6">
              <div className="border border-emerald-200 bg-slate-50 p-3">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="w-full border border-emerald-200 bg-white object-contain shadow-sm"
                />
              </div>

              <div className="grid gap-4 border border-emerald-200 bg-emerald-50/40 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Statutory License / Reg. No.
                  </p>
                  <p className="mt-1 text-base font-extrabold text-emerald-900">
                    {activeCert.licenseNumber}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Issue &amp; Compliance Status
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {activeCert.issuedDate} ({activeCert.validity})
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Licensee / Store Entity
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {activeCert.licensee}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Qualified Person-in-Charge
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {activeCert.pharmacistInCharge}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Licensed Premises Address
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {activeCert.premises}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Authorized Scope
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeCert.scope}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Statutory Conditions of License
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeCert.conditions.map((cond) => (
                    <li
                      key={cond}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/QR.png"
                    alt="Verification QR Code"
                    className="h-14 w-14 border border-emerald-200 bg-white p-1 object-contain"
                  />
                  <div className="text-xs text-slate-600">
                    <p className="font-bold text-slate-900">
                      Counter QR Verified Display
                    </p>
                    <p>Scan at store for live stock &amp; license lookup</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    <Printer className="h-4 w-4" />
                    Print View
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    className="bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CertificatesSection
