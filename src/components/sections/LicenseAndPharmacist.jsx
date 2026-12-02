import { BadgeCheck, Building2, FileBadge2, MapPin, ShieldCheck, UserCheck } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { PHARMACIST_INFO, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Displays mandatory Retail Drug License (Form 20 & 21) and Registered Pharmacist in EN / HI / Hinglish.
 */
function LicenseAndPharmacist() {
  const { copy } = useLanguage()

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.licenseBadge}
            title={copy.sections.licenseTitle}
            subtitle={copy.sections.licenseSub}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Drug License & Premises Card */}
          <Reveal direction="left" delay={80}>
            <div className="h-full border border-emerald-100 bg-emerald-50/40 p-6 shadow-lg shadow-emerald-950/10 transition hover:shadow-xl sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-emerald-600 text-white shadow-sm">
                    <FileBadge2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {copy.ui.licenseCardTitle}
                    </h3>
                    <p className="text-xs font-medium text-emerald-700">
                      {STORE_INFO.fsdaZone}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-xs">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {copy.ui.activeStatus}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-emerald-100 bg-white p-3.5 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    {copy.ui.form20Label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-800">
                    {STORE_INFO.drugLicenseForm20}
                  </p>
                </div>
                <div className="border border-emerald-100 bg-white p-3.5 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    {copy.ui.form21Label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-800">
                    {STORE_INFO.drugLicenseForm21}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 border border-emerald-100 bg-white p-4 text-sm text-slate-700 shadow-sm">
                <div className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="text-slate-900">
                      {copy.ui.licenseHolderLabel}
                    </strong>{' '}
                    {STORE_INFO.licenseHolder}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="text-slate-900">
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
            <div className="h-full border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-950/10 transition hover:shadow-xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-gradient-to-br from-emerald-600 to-emerald-800 text-xl font-extrabold text-white shadow-md">
                    RKS
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {copy.ui.pharmacistBadge}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {PHARMACIST_INFO.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-600">
                      {PHARMACIST_INFO.qualification}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-slate-100 bg-slate-50/70 p-3.5 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    {copy.ui.regNoLabel}
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-800">
                    {PHARMACIST_INFO.registrationNo}
                  </p>
                </div>
                <div className="border border-slate-100 bg-slate-50/70 p-3.5 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    {copy.ui.councilLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {PHARMACIST_INFO.council}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 border border-emerald-100 bg-emerald-50/50 p-4 text-sm text-slate-700 shadow-sm">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-slate-900">
                    {PHARMACIST_INFO.experience}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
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
