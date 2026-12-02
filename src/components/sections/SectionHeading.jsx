/**
 * Shared clean section header for consistent typography and spacing across all pages.
 */
function SectionHeading({ badge, title, subtitle, hindiSubtitle, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      {badge && (
        <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {badge}
        </span>
      )}
      <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {hindiSubtitle && (
        <p className="mt-1 text-sm font-medium text-slate-500">{hindiSubtitle}</p>
      )}
      {subtitle && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
