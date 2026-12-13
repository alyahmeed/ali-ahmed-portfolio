import { useEffect, useRef } from 'react'

/**
 * Calm page background: a faint dot grid that fades out down the page, three slow
 * glows in the logo's colours, and a soft light that follows the pointer.
 * Sits behind everything and never takes clicks.
 */
export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = matchMedia('(pointer: fine)').matches
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || still) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="bg-fx" ref={ref} aria-hidden="true">
      <i className="g g1"></i>
      <i className="g g2"></i>
      <i className="g g3"></i>
      <i className="dots"></i>
      <i className="spot"></i>
    </div>
  )
}
