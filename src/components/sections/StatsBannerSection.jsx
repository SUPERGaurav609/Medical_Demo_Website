import Reveal from '../Reveal'

const STATS = [
  { value: '10+ Years', label: 'Clinical & Pharmacy Heritage' },
  { value: '50+', label: 'Specialist Doctors' },
  { value: '2,500+', label: 'Verified Medicines in Catalog' },
  { value: '100%', label: 'MRP & UP FSDA Compliant' },
]

/**
 * High-contrast medical green stats milestone strip with left/right reveal and crisp shadow.
 */
function StatsBannerSection() {
  return (
    <section className="bg-emerald-800 py-10 text-white shadow-lg sm:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((item, idx) => (
          <Reveal
            key={item.label}
            direction={idx % 2 === 0 ? 'left' : 'right'}
            delay={idx * 70}
          >
            <div className="h-full border border-emerald-600/50 bg-emerald-900/40 p-5 text-center shadow-md shadow-emerald-950/25">
              <p className="text-2xl font-extrabold text-white sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-200 sm:text-sm">
                {item.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default StatsBannerSection
