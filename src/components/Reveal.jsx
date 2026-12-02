import { useEffect, useRef, useState } from 'react'

const OFFSET_CLASSES = {
  left: '-translate-x-8 sm:-translate-x-12',
  right: 'translate-x-8 sm:translate-x-12',
  up: 'translate-y-8',
}

/**
 * Smooth IntersectionObserver reveal wrapper that glides cards/sections in from left or right on scroll.
 */
function Reveal({
  children,
  direction = 'left',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hiddenOffset = OFFSET_CLASSES[direction] || OFFSET_CLASSES.left

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        visible
          ? 'translate-x-0 translate-y-0 opacity-100'
          : `opacity-0 ${hiddenOffset}`
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Reveal
