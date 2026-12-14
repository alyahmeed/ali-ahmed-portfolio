import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLocale } from '../../i18n/LocaleContext'

/**
 * Custom pointer for mouse users: a dot on the exact spot and a thin ring that trails it.
 * Over links the ring grows; over work it fills and names the action (View, Play, Open, Visit).
 * Touch screens never see it. With reduced motion the ring does not trail and only shows on hover.
 */
export default function Cursor() {
  const { t } = useLocale()
  const words = useRef(t.cursor)
  words.current = t.cursor
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label || !matchMedia('(pointer: fine)').matches) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('has-cursor')
    if (still) root.classList.add('cur-still')

    let x = 0, y = 0, rx = 0, ry = 0, last = 0, frame = 0, shown = false
    let current = '', currentWord = ''

    const tick = (now: number) => {
      // Ease the ring toward the pointer at the same speed whatever the screen's refresh rate
      const k = still ? 1 : 1 - Math.pow(0.75, Math.min(now - last, 64) / 16.7)
      last = now
      rx += (x - rx) * k
      ry += (y - ry) * k
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0
    }

    const show = (on: boolean) => {
      shown = on
      root.classList.toggle('cur-on', on)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return show(false)
      x = e.clientX
      y = e.clientY
      if (!shown) {
        rx = x
        ry = y
        show(true)
      }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const setState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null
      let state = ''
      let word = ''
      if (el?.closest('input, textarea, select, [contenteditable]')) state = 'is-text'
      else if (el?.closest('.item')) {
        state = 'is-work'
        word = el.closest('.item')!.querySelector('.play-badge') ? words.current.play : words.current.view
      } else if (el?.closest('.cat')) {
        state = 'is-work'
        word = words.current.open
      } else if (el?.closest('.dev-shot')) {
        state = 'is-work'
        word = words.current.visit
      } else if (el?.closest('a, button, [role="button"], label, summary')) state = 'is-link'
      // Most moves stay in the same state: touch the DOM only when something changes
      if (state === current && word === currentWord) return
      current = state
      currentWord = word
      ring.className = `cur cur-ring ${state}`
      dot.className = `cur cur-dot ${state}`
      if (word) label.textContent = word
    }

    const onOver = (e: PointerEvent) => setState(e.target)
    // Leaving the window, or entering a Facebook player (its own page, which reports no movement)
    const onOut = (e: PointerEvent) => {
      const to = e.relatedTarget
      if (!to || (to instanceof Element && to.tagName === 'IFRAME')) show(false)
    }
    const onDown = () => root.classList.add('cur-down')
    const onUp = () => root.classList.remove('cur-down')
    const onBlur = () => show(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('blur', onBlur)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('blur', onBlur)
      root.classList.remove('has-cursor', 'cur-still', 'cur-on', 'cur-down')
    }
  }, [])

  return createPortal(
    <>
      <div className="cur cur-ring" ref={ringRef} aria-hidden="true">
        <i></i>
        <span className="cur-label" ref={labelRef}></span>
      </div>
      <div className="cur cur-dot" ref={dotRef} aria-hidden="true"></div>
    </>,
    document.body,
  )
}
