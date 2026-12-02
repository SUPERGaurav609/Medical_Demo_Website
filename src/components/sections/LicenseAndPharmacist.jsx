import { BadgeCheck, Building2, FileBadge2, MapPin, ShieldCheck, UserCheck } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { PHARMACIST_INFO, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Displays mandatory Retail Drug License (Form 20 & 21) and Registered Pharmacist.
 * Supports light mode for inner pages and high-contrast dark obsidian-slate mode for Home redesign.
 */
function LicenseAndPharmacist({ dark = false }) {
  const { copy } = useLanguage()

  return (
    <section
      className={
        dark
          ? 'border-t border-slate-800 bg-slate-950 py-14 text-white sm:py-18'
          : 'bg-white py-12 sm:py-16'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          {dark ? (
            <div className="max-w-3xl">
              <span className="inline-block border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                {copy.ui.licenseBadge}
              </span>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {copy.sections.licenseTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {copy.sections.licenseSub}
              </p>
            </div>
          ) : (
            <SectionHeading
              badge={copy.ui.licenseBadge}
              title={copy.sections.licenseTitle}
              subtitle={copy.sections.licenseSub}
            />
          )}
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Drug License & Premises Card */}
          <Reveal direction="left" delay={80}>
            <div
              className={`h-full border p-6 shadow-xl transition sm:p-7 ${
                dark
                  ? 'border-emerald-500/30 bg-slate-900/90 hover:border-emerald-400/50'
                  : 'border-emerald-100 bg-emerald-50/40 shadow-emerald-950/10 hover:shadow-xl'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-emerald-600 text-white shadow-sm">
                    <FileBadge2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3
                      className={`text-lg font-bold ${
                        dark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {copy.ui.licenseCardTitle}
                    </h3>
                    <p
                      className={`text-xs font-medium ${
                        dark ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    >
                      {STORE_INFO.fsdaZone}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold ${
                    dark
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-emerald-100 text-emerald-800 shadow-xs'
                  }`}
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {copy.ui.activeStatus}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div
                  className={`border p-3.5 ${
                    dark
                      ? 'border-slate-700 bg-slate-800/80'
                      : 'border-emerald-100 bg-white shadow-sm'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-wide uppercase ${
                      dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {copy.ui.form20Label}
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      dark ? 'text-emerald-300' : 'text-emerald-800'
                    }`}
                  >
                    {STORE_INFO.drugLicenseForm20}
                  </p>
                </div>
                <div
                  className={`border p-3.5 ${
                    dark
                      ? 'border-slate-700 bg-slate-800/80'
                      : 'border-emerald-100 bg-white shadow-sm'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-wide uppercase ${
                      dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {copy.ui.form21Label}
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      dark ? 'text-emerald-300' : 'text-emerald-800'
                    }`}
                  >
                    {STORE_INFO.drugLicenseForm21}
                  </p>
                </div>
              </div>

              <div
                className={`mt-4 space-y-2.5 border p-4 text-sm ${
                  dark
                    ? 'border-slate-700 bg-slate-800/60 text-slate-300'
                    : 'border-emerald-100 bg-white text-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <Building2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      dark ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  />
                  <span>
                    <strong className={dark ? 'text-white' : 'text-slate-900'}>
                      {copy.ui.licenseHolderLabel}
                    </strong>{' '}
                    {STORE_INFO.licenseHolder}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      dark ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  />
                  <span>
                    <strong className={dark ? 'text-white' : 'text-slate-900'}>
                      {copy.ui.premisesLabel}
                    </strong>{' '}
                    {STORE_INFO.premisesAddress}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Appointed Registered Pharmacist Card */}
          <Reveal direction="right" delay={140}>
            <div
              className={`h-full border p-6 shadow-xl transition sm:p-7 ${
                dark
                  ? 'border-emerald-500/30 bg-slate-900/90 hover:border-emerald-400/50'
                  : 'border-emerald-100 bg-white shadow-emerald-950/10 hover:shadow-xl'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 text-xl font-extrabold text-white shadow-md">
                    RKS
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold ${
                        dark
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {copy.ui.pharmacistBadge}
                    </span>
                    <h3
                      className={`mt-1 text-lg font-bold ${
                        dark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {PHARMACIST_INFO.name}
                    </h3>
                    <p
                      className={`text-xs font-medium ${
                        dark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {PHARMACIST_INFO.qualification}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div
                  className={`border p-3.5 ${
                    dark
                      ? 'border-slate-700 bg-slate-800/80'
                      : 'border-slate-100 bg-slate-50/70 shadow-sm'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-wide uppercase ${
                      dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {copy.ui.regNoLabel}
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      dark ? 'text-emerald-300' : 'text-emerald-800'
                    }`}
                  >
                    {PHARMACIST_INFO.registrationNo}
                  </p>
                </div>
                <div
                  className={`border p-3.5 ${
                    dark
                      ? 'border-slate-700 bg-slate-800/80'
                      : 'border-slate-100 bg-slate-50/70 shadow-sm'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-wide uppercase ${
                      dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {copy.ui.councilLabel}
                  </p>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      dark ? 'text-slate-200' : 'text-slate-800'
                    }`}
                  >
                    {PHARMACIST_INFO.council}
                  </p>
                </div>
              </div>

              <div
                className={`mt-4 flex items-start gap-2.5 border p-4 text-sm ${
                  dark
                    ? 'border-emerald-500/20 bg-emerald-950/50 text-slate-300'
                    : 'border-emerald-100 bg-emerald-50/50 text-slate-700 shadow-sm'
                }`}
              >
                <UserCheck
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    dark ? 'text-emerald-400' : 'text-emerald-600'
                  }`}
                />
                <div>
                  <p
                    className={`font-semibold ${
                      dark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {PHARMACIST_INFO.experience}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      dark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {PHARMACIST_INFO.dutyShift}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default LicenseAndPharmacist
