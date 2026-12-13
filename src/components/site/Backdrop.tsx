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
    const spot = el.querySelector<HTMLElement>('.spot')
    if (!spot) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // Moving with transform only: no repaint, just the compositor sliding the circle
        spot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
        el.classList.add('lit')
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
