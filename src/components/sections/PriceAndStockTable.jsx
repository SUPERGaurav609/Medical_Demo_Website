import { useMemo, useState } from 'react'
import { CheckCircle2, Layers, Pill, Search, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { MEDICINE_STOCK, STORE_INFO } from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const STOCK_STYLE = {
  'In stock': {
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-500',
  },
  'Low stock': {
    badge: 'border-amber-200 bg-amber-50 text-amber-800',
    dot: 'bg-amber-500',
  },
  'Out of stock': {
    badge: 'border-slate-200 bg-slate-100 text-slate-600',
    dot: 'bg-slate-400',
  },
}

const CATEGORIES = ['All', 'OTC', 'Prescription', 'Wellness', 'Medical Devices', 'Generic']

/**
 * Redesigned modern Medicine Price & Stock Matrix with live stock counts,
 * savings badges, desktop table, and phone-friendly card layout.
 */
function PriceAndStockTable({ showPtrPtc = false }) {
  const { lang, copy } = useLanguage()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [stockFilter, setStockFilter] = useState('All')
  const [showHospitalPrices, setShowHospitalPrices] = useState(showPtrPtc)

  const stockLabels = {
    'In stock': copy.ui.inStock,
    'Low stock': copy.ui.lowStock,
    'Out of stock': copy.ui.outOfStock,
  }

  const counts = useMemo(() => {
    const inStock = MEDICINE_STOCK.filter((m) => m.stock === 'In stock').length
    const lowStock = MEDICINE_STOCK.filter((m) => m.stock === 'Low stock').length
    return {
      total: MEDICINE_STOCK.length,
      inStock,
      lowStock,
    }
  }, [])

  const categoryCounts = useMemo(() => {
    const map = { All: MEDICINE_STOCK.length }
    for (const item of MEDICINE_STOCK) {
      map[item.category] = (map[item.category] || 0) + 1
    }
    return map
  }, [])

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MEDICINE_STOCK.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesStock =
        stockFilter === 'All' || item.stock === stockFilter
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.generic.toLowerCase().includes(q)
      return matchesCat && matchesStock && matchesQuery
    })
  }, [query, selectedCategory, stockFilter])

  const cleanDate = STORE_INFO.stockUpdatedOn.replace(/\s*\(Weekly Updated\)/i, '')

  return (
    <section
      id="stock-list"
      className="border-t border-slate-200 bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Title + Live Inventory Counters */}
        <Reveal direction="left">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              badge={`${copy.ui.weeklyBadge} • ${cleanDate}`}
              title={copy.sections.stockTitle}
              hindiSubtitle={lang === 'en' ? 'दवा मूल्य और स्टॉक सूची' : undefined}
              subtitle={copy.sections.stockSub}
            />

            {/* Interactive Quick Stock Status Summary Cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setStockFilter('All')}
                className={`border px-3.5 py-2.5 text-left transition ${
                  stockFilter === 'All'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                }`}
              >
                <span className="block text-[10px] font-bold tracking-wider uppercase opacity-75">
                  {lang === 'hi' ? 'कुल दवाएं' : 'Total Listed'}
                </span>
                <span className="mt-0.5 block text-lg font-extrabold tabular-nums">
                  {counts.total}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setStockFilter(stockFilter === 'In stock' ? 'All' : 'In stock')
                }
                className={`border px-3.5 py-2.5 text-left transition ${
                  stockFilter === 'In stock'
                    ? 'border-emerald-700 bg-emerald-700 text-white shadow-md'
                    : 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100/70'
                }`}
              >
                <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase opacity-80">
                  <span className="h-2 w-2 bg-emerald-400" />
                  {copy.ui.inStock}
                </span>
                <span className="mt-0.5 block text-lg font-extrabold tabular-nums">
                  {counts.inStock}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setStockFilter(
                    stockFilter === 'Low stock' ? 'All' : 'Low stock',
                  )
                }
                className={`border px-3.5 py-2.5 text-left transition ${
                  stockFilter === 'Low stock'
                    ? 'border-amber-600 bg-amber-600 text-white shadow-md'
                    : 'border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100/70'
                }`}
              >
                <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase opacity-80">
                  <span className="h-2 w-2 bg-amber-400" />
                  {copy.ui.lowStock}
                </span>
                <span className="mt-0.5 block text-lg font-extrabold tabular-nums">
                  {counts.lowStock}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Modern Control Bar: Search + Categories + PTR Toggle */}
        <Reveal direction="right" delay={60}>
          <div className="mt-7 border border-slate-200 bg-slate-50/80 p-3.5 shadow-sm sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Box */}
              <div className="relative flex-1 lg:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.ui.searchPlaceholder}
                  aria-label={copy.ui.searchPlaceholder}
                  className="w-full border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-800 shadow-xs outline-none transition focus:border-emerald-600"
                />
              </div>

              {/* PTR / Generic Toggle + Results Counter */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Layers className="h-3.5 w-3.5 text-emerald-600" />
                  {filteredMedicines.length} / {MEDICINE_STOCK.length}
                </span>

                <button
                  type="button"
                  onClick={() => setShowHospitalPrices((prev) => !prev)}
                  className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-bold shadow-xs transition ${
                    showHospitalPrices
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {showHospitalPrices ? copy.ui.hidePtr : copy.ui.showPtr}
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-3.5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-3.5">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-800'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                        isActive
                          ? 'bg-emerald-900/60 text-emerald-100'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Desktop Sleek Table (md+) */}
        <Reveal direction="right" delay={100}>
          <div className="mt-5 hidden overflow-hidden border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950 text-[11px] font-bold tracking-wider text-emerald-200 uppercase">
                <tr>
                  <th className="px-5 py-4">{copy.ui.colMedicine}</th>
                  <th className="px-4 py-4">Category</th>
                  <th className="px-4 py-4">{copy.ui.colPack}</th>
                  {showHospitalPrices && (
                    <th className="px-4 py-4">{copy.ui.colPtr}</th>
                  )}
                  <th className="px-4 py-4">{copy.ui.colMrp}</th>
                  <th className="px-4 py-4">{copy.ui.colPrice}</th>
                  <th className="px-5 py-4 text-right">{copy.ui.colStock}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMedicines.map((med) => {
                  const style =
                    STOCK_STYLE[med.stock] || STOCK_STYLE['In stock']
                  const hasDiscount = med.ourPrice < med.mrp
                  const discountPct = hasDiscount
                    ? Math.round(((med.mrp - med.ourPrice) / med.mrp) * 100)
                    : 0

                  return (
                    <tr
                      key={med.name}
                      className="border-l-4 border-l-transparent transition hover:border-l-emerald-600 hover:bg-emerald-50/35"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-50 text-emerald-700">
                            <Pill className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-slate-900">
                                {med.name}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 text-[10px] font-bold ${
                                  med.rxRequired
                                    ? 'bg-amber-50 text-amber-800'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {med.rxRequired ? 'Rx' : 'OTC'}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {med.manufacturer}
                              {showHospitalPrices ? ` • ${med.generic}` : ''}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                          {med.category}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-xs font-semibold text-slate-600 tabular-nums">
                        {med.pack}
                      </td>

                      {showHospitalPrices && (
                        <td className="px-4 py-4 text-xs font-medium text-slate-500 tabular-nums">
                          ₹{med.ptr.toFixed(2)}
                        </td>
                      )}

                      <td className="px-4 py-4 text-sm text-slate-500 tabular-nums">
                        <span className={hasDiscount ? 'line-through' : ''}>
                          ₹{med.mrp.toFixed(2)}
                        </span>
                      </td>

                      <td className="px-4 py-4 tabular-nums">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-extrabold text-slate-900">
                            ₹{med.ourPrice.toFixed(2)}
                          </span>
                          {discountPct > 0 && (
                            <span className="bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                              {discountPct}% OFF
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 border px-3 py-1 text-xs font-semibold ${style.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 ${style.dot}`} />
                          {stockLabels[med.stock] || med.stock}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {filteredMedicines.length === 0 && (
                  <tr>
                    <td
                      colSpan={showHospitalPrices ? 7 : 6}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      {copy.ui.noMedFound} {STORE_INFO.phoneDisplay}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List (< md) — Zero Horizontal Scroll */}
          <div className="mt-5 grid gap-3 md:hidden">
            {filteredMedicines.map((med) => {
              const style = STOCK_STYLE[med.stock] || STOCK_STYLE['In stock']
              const hasDiscount = med.ourPrice < med.mrp
              return (
                <div
                  key={med.name}
                  className="border border-slate-200 border-l-4 border-l-emerald-600 bg-white p-4 shadow-md shadow-slate-900/5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {med.name}
                        </h3>
                        <span
                          className={`px-1.5 py-0.5 text-[10px] font-bold ${
                            med.rxRequired
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {med.rxRequired ? 'Rx' : 'OTC'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {med.manufacturer} • {med.pack} • {med.category}
                      </p>
                      {showHospitalPrices && (
                        <p className="mt-1 text-[11px] font-medium text-emerald-700">
                          {med.generic} • PTR: ₹{med.ptr.toFixed(2)}
                        </p>
                      )}
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 ${style.dot}`} />
                      {stockLabels[med.stock] || med.stock}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-base font-extrabold text-slate-900">
                        ₹{med.ourPrice.toFixed(2)}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-slate-400 line-through">
                          MRP ₹{med.mrp.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Within MRP
                    </span>
                  </div>
                </div>
              )
            })}
            {filteredMedicines.length === 0 && (
              <div className="border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                {copy.ui.noMedFound} {STORE_INFO.phoneDisplay}.
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PriceAndStockTable
