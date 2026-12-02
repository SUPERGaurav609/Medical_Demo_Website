import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Modern, minimal brand-logo page transition loader with smooth fade-out and gliding progress beam.
 */
function PageLoader() {
  const { pathname } = useLocation()
  const [prevPath, setPrevPath] = useState(pathname)
  const [phase, setPhase] = useState('idle') // 'idle' | 'active' | 'fading'

  if (pathname !== prevPath) {
    setPrevPath(pathname)
    setPhase('active')
  }

  useEffect(() => {
    if (phase === 'idle') return undefined

    if (phase === 'active') {
      const fadeTimer = setTimeout(() => setPhase('fading'), 380)
      return () => clearTimeout(fadeTimer)
    }

    const doneTimer = setTimeout(() => setPhase('idle'), 200)
    return () => clearTimeout(doneTimer)
  }, [phase])

  if (phase === 'idle') return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white/92 backdrop-blur-md transition-opacity duration-200 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top Edge Sleek Progress Line */}
      <div className="fixed inset-x-0 top-0 h-[3px] bg-emerald-100">
        <div
          key={pathname}
          className="animate-loader-top h-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500"
        />
      </div>

      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 bg-emerald-200/35 blur-3xl"
      />

      {/* Minimal Center Brand Stage */}
      <div className="animate-loader-logo relative flex flex-col items-center px-6 py-8">
        <div className="bg-white px-7 py-5 shadow-xl shadow-emerald-950/10 ring-1 ring-emerald-100">
          <img
            src="/logo.png"
            alt="Brand Logo"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </div>

        {/* Sleek Gliding Beam Track */}
        <div className="mt-5 h-1 w-48 overflow-hidden bg-emerald-100">
          <div className="animate-loader-beam h-full w-20 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500" />
        </div>

        <p className="mt-3 text-[11px] font-semibold tracking-[0.22em] text-emerald-800/80 uppercase">
          Loading Page
        </p>
      </div>
    </div>
  )
}

export default PageLoader
