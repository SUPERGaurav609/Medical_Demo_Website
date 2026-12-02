import { useMemo, useState } from 'react'
import {
  Activity,
  Droplets,
  HeartHandshake,
  Layers,
  MessageCircle,
  Pill,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import {
  CATALOG_CATEGORIES,
  MEDICINE_STOCK,
  STORE_INFO,
} from '../../data/medicalData'
import Reveal from '../Reveal'
import SectionHeading from './SectionHeading'

const CAT_ICONS = {
  OTC: Pill,
  Wellness: HeartHandshake,
  'Medical Devices': Stethoscope,
  Generic: Layers,
}

const PRODUCT_TYPE_STYLES = {
  tablet: {
    icon: Pill,
    bg: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-600 text-white',
    label: 'Tablets',
  },
  syrup: {
    icon: Droplets,
    bg: 'from-sky-50 to-emerald-50',
    iconBg: 'bg-emerald-700 text-white',
    label: 'Liquid / Syrup',
  },
  ointment: {
    icon: Sparkles,
    bg: 'from-emerald-50 to-lime-50',
    iconBg: 'bg-emerald-600 text-white',
    label: 'Topical Care',
  },
  wellness: {
    icon: HeartHandshake,
    bg: 'from-emerald-50 to-amber-50/50',
    iconBg: 'bg-emerald-700 text-white',
    label: 'Supplement',
  },
  device: {
    icon: Activity,
    bg: 'from-slate-50 to-emerald-50',
    iconBg: 'bg-emerald-800 text-white',
    label: 'Medical Device',
  },
}

const STOCK_BADGES = {
  'In stock': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Low stock': 'bg-amber-100 text-amber-800 border-amber-200',
  'Out of stock': 'bg-slate-200 text-slate-700 border-slate-300',
}

const PRODUCT_FILTERS = [
  'All',
  'OTC',
  'Wellness',
  'Medical Devices',
  'Generic',
  'Prescription',
]

/**
 * Displays structured pharmacy categories & all products with sharp cards, shadows, and left/right reveal.
 */
function CategoryCatalogSection() {
  const { lang, copy } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('All')

  const products = useMemo(() => {
    if (activeCategory === 'All') return MEDICINE_STOCK
    return MEDICINE_STOCK.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="all-products"
      className="border-t border-slate-100 bg-emerald-50/40 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left">
          <SectionHeading
            badge="Structured Store Catalog"
            title={copy.sections.catalogTitle}
            subtitle={copy.sections.catalogSub}
          />
        </Reveal>

        {/* 4 Category Summary Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATALOG_CATEGORIES.map((cat, idx) => {
            const Icon = CAT_ICONS[cat.id] || Pill
            const isSelected = activeCategory === cat.id
            return (
              <Reveal
                key={cat.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 70}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveCategory(isSelected ? 'All' : cat.id)
                  }
                  className={`flex h-full w-full flex-col justify-between border p-5 text-left shadow-md shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:shadow-xl ${
                    isSelected
                      ? 'border-emerald-600 bg-white ring-2 ring-emerald-500/20'
                      : 'border-emerald-100 bg-white hover:border-emerald-200'
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center bg-emerald-50 text-emerald-700 shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {cat.status}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {lang === 'hi' ? cat.hiTitle : cat.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="mt-5 w-full border-t border-slate-100 pt-3.5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                      <span>{cat.sampleCount}</span>
                      <span className="font-semibold text-emerald-700">
                        {cat.priceRange}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-emerald-700">
                      {isSelected ? 'Showing Category ✓' : 'Filter Products ↓'}
                    </p>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>

        {/* All Products Filter Bar */}
        <Reveal direction="right">
          <div className="mt-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                {activeCategory === 'All'
                  ? `All Pharmacy Products (${products.length})`
                  : `${activeCategory} Products (${products.length})`}
              </h3>
              <p className="text-xs text-slate-500">
                Verified MRP, pack details, description &amp; live weekly stock status
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PRODUCT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold shadow-xs transition ${
                    activeCategory === cat
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'border border-emerald-200 bg-white text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Full Product Cards Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item, idx) => {
            const visual =
              PRODUCT_TYPE_STYLES[item.productType] ||
              PRODUCT_TYPE_STYLES.tablet
            const VisualIcon = visual.icon
            const isOut = item.stock === 'Out of stock'
            const hasDiscount = item.ourPrice < item.mrp
            const waText = encodeURIComponent(
              `Hello MedCare+, I want to ${isOut ? 'ask availability for' : 'order'} ${item.name} (${item.pack}).`,
            )

            return (
              <Reveal
                key={item.name}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 4) * 60}
              >
                <div className="flex h-full flex-col justify-between overflow-hidden border border-emerald-100 bg-white shadow-md shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-xl">
                  <div>
                    <div
                      className={`relative flex items-center justify-between bg-gradient-to-br ${visual.bg} px-4 py-5`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-12 w-12 items-center justify-center shadow-md ${visual.iconBg}`}
                        >
                          <VisualIcon className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="block text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                            {item.category}
                          </span>
                          <span className="block text-xs font-medium text-slate-600">
                            {visual.label}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`border px-2.5 py-0.5 text-[10px] font-semibold ${
                          STOCK_BADGES[item.stock] || STOCK_BADGES['In stock']
                        }`}
                      >
                        {item.stock}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          {item.name}
                        </h4>
                        <span
                          className={`shrink-0 px-1.5 py-0.5 text-[10px] font-bold ${
                            item.rxRequired
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {item.rxRequired ? 'Rx' : 'OTC'}
                        </span>
                      </div>

                      <p className="mt-0.5 text-[11px] font-medium text-emerald-700">
                        {item.manufacturer} • {item.pack}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        Salt: {item.generic}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-slate-900">
                          ₹{item.ourPrice.toFixed(2)}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-slate-400 line-through">
                            ₹{item.mrp.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500">
                        MRP: ₹{item.mrp.toFixed(2)}
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${waText}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 border px-3 py-1.5 text-xs font-semibold shadow-xs transition ${
                        isOut
                          ? 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {isOut ? 'Ask' : 'Order'}
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoryCatalogSection
