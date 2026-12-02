import { useMemo, useState } from 'react'
import { MessageCircle, Search } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { MEDICINE_STOCK, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const STOCK_BADGES = {
  'In stock': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Low stock': 'bg-amber-50 text-amber-700 border-amber-200',
  'Out of stock': 'bg-slate-100 text-slate-600 border-slate-200',
}

const CATEGORIES = ['All', 'OTC', 'Prescription', 'Wellness', 'Medical Devices', 'Generic']

/**
 * Interactive "Price & stock list / दवा मूल्य और स्टॉक सूची" table supporting EN / HI / Hinglish.
 */
function PriceAndStockTable({ showPtrPtc = false }) {
  const { copy } = useLanguage()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showHospitalPrices, setShowHospitalPrices] = useState(showPtrPtc)

  const stockLabels = {
    'In stock': copy.ui.inStock,
    'Low stock': copy.ui.lowStock,
    'Out of stock': copy.ui.outOfStock,
  }

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MEDICINE_STOCK.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.generic.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, selectedCategory])

  return (
    <section
      id="stock-list"
      className="border-t border-slate-100 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeading
              badge={`${copy.ui.weeklyBadge} • ${STORE_INFO.stockUpdatedOn}`}
              title={copy.sections.stockTitle}
              hindiSubtitle="दवा मूल्य और स्टॉक सूची"
              subtitle={copy.sections.stockSub}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.ui.searchPlaceholder}
                  aria-label={copy.ui.searchPlaceholder}
                  className="w-full border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-9 text-sm text-slate-800 shadow-xs outline-none transition focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowHospitalPrices((prev) => !prev)}
                className={`border px-3.5 py-2 text-xs font-semibold shadow-sm transition ${
                  showHospitalPrices
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                {showHospitalPrices ? copy.ui.hidePtr : copy.ui.showPtr}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold shadow-xs transition ${
                selectedCategory === cat
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:text-emerald-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Responsive Table */}
        <Reveal direction="right" delay={100}>
          <div className="mt-5 overflow-hidden border border-slate-200 bg-white shadow-lg shadow-emerald-950/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">{copy.ui.colMedicine}</th>
                    <th className="px-4 py-3.5">{copy.ui.colPack}</th>
                    {showHospitalPrices && (
                      <th className="px-4 py-3.5">{copy.ui.colPtr}</th>
                    )}
                    <th className="px-4 py-3.5">{copy.ui.colMrp}</th>
                    <th className="px-4 py-3.5">{copy.ui.colPrice}</th>
                    <th className="px-4 py-3.5">{copy.ui.colStock}</th>
                    <th className="px-5 py-3.5 text-right">
                      {copy.ui.colAction}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMedicines.map((med) => {
                    const isOut = med.stock === 'Out of stock'
                    const badgeStyle =
                      STOCK_BADGES[med.stock] || STOCK_BADGES['In stock']
                    const waText = encodeURIComponent(
                      `Hello MedCare+, I would like to ${isOut ? 'ask availability for' : 'order'} ${med.name} (${med.pack}).`,
                    )
                    return (
                      <tr
                        key={med.name}
                        className="transition-colors hover:bg-emerald-50/35"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">
                              {med.name}
                            </span>
                            {med.rxRequired && (
                              <span className="bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                Rx
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {med.manufacturer} • {med.pack}
                            {showHospitalPrices ? ` • ${med.generic}` : ''}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-slate-600">
                          {med.pack}
                        </td>
                        {showHospitalPrices && (
                          <td className="px-4 py-3.5 text-xs font-medium text-slate-500">
                            ₹{med.ptr.toFixed(2)}
                          </td>
                        )}
                        <td className="px-4 py-3.5 text-sm text-slate-600">
                          ₹{med.mrp.toFixed(2)}
                        </td>
                        <td className="px-4 py-3.5 text-sm font-bold text-slate-900">
                          ₹{med.ourPrice.toFixed(2)}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                          >
                            {stockLabels[med.stock] || med.stock}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <a
                            href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${waText}`}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-1.5 border px-3.5 py-1 text-xs font-semibold shadow-xs transition ${
                              isOut
                                ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                : 'border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-50'
                            }`}
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            {isOut ? copy.ui.btnAsk : copy.ui.btnOrder}
                          </a>
                        </td>
                      </tr>
                    )
                  })}
                  {filteredMedicines.length === 0 && (
                    <tr>
                      <td
                        colSpan={showHospitalPrices ? 7 : 6}
                        className="px-5 py-8 text-center text-sm text-slate-500"
                      >
                        {copy.ui.noMedFound} {STORE_INFO.phoneDisplay}.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PriceAndStockTable
