import { useState } from 'react'
import { CheckCircle2, ExternalLink, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

/**
 * Contact & Medicine Inquiry form paired with Google Map embed in EN / HI / Hinglish.
 */
function ContactFormAndMapSection() {
  const { copy } = useLanguage()
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge={copy.ui.inquiryBadge}
            title={copy.sections.contactTitle}
            subtitle={copy.sections.contactSub}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Inquiry Form */}
          <Reveal direction="left" delay={80} className="lg:col-span-7">
            {sent ? (
              <div className="h-full border border-emerald-200 bg-emerald-50 p-8 text-center shadow-lg shadow-emerald-950/10">
                <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {copy.ui.msgSentTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {name || 'Patient'} ({phone || STORE_INFO.phoneDisplay})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setPhone('')
                    setMessage('')
                  }}
                  className="mt-5 bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-700"
                >
                  {copy.ui.sendAnother}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="h-full space-y-4 border border-slate-200 bg-white p-6 shadow-lg shadow-emerald-950/10 sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {copy.ui.yourName}
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.ui.namePlaceholder}
                      className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {copy.ui.phoneLabel}
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    {copy.ui.msgLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.ui.msgPlaceholder}
                    className="mt-1.5 w-full border border-slate-200 px-3.5 py-2.5 text-sm shadow-xs outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-lg sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {copy.ui.sendInquiry}
                </button>
              </form>
            )}
          </Reveal>

          {/* Map & Location Card */}
          <Reveal direction="right" delay={140} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-lg shadow-emerald-950/10 transition hover:shadow-xl sm:p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center bg-emerald-600 text-white shadow-md">
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {copy.ui.visitTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {STORE_INFO.premisesAddress}
                </p>
                <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <p>
                    <strong className="text-slate-800">
                      {copy.ui.workingHoursLabel}
                    </strong>{' '}
                    {STORE_INFO.opdHours}
                  </p>
                  <p>
                    <strong className="text-slate-800">
                      {copy.ui.pharmacyLabel}
                    </strong>{' '}
                    {STORE_INFO.pharmacyHours}
                  </p>
                  <p>
                    <strong className="text-slate-800">
                      {copy.ui.helplineLabel}
                    </strong>{' '}
                    {STORE_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="mt-4 overflow-hidden border border-emerald-200 bg-white shadow-sm">
                <iframe
                  title="Store Location Map - Sector O, Aliganj, Lucknow"
                  src={STORE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full border-0"
                />
              </div>

              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-950/20 transition hover:bg-emerald-800 hover:shadow-lg"
              >
                <ExternalLink className="h-4 w-4" />
                {copy.ui.openMaps}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default ContactFormAndMapSection
