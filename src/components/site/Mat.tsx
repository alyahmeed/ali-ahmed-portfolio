import { useEffect, useRef } from 'react'
import { projects } from '../../data/portfolio'
import { useLocale } from '../../i18n/LocaleContext'
import { small } from '../../lib/small'

type Work = { src: string; ratio: string; shape: string; cat: string; title: string; client: string; go: string }

const pad = (n: number) => String(n).padStart(2, '0')
const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/**
 * The green cutting mat: past work lands on it one card at a time, with a
 * running timecode and short VHS glitch bursts. Ported from the reference.
 */
export default function Mat() {
  const { t } = useLocale()
  const matRef = useRef<HTMLElement>(null)
  const tcRef = useRef<HTMLSpanElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const totalRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const mat = matRef.current!
    const tc = tcRef.current!
    const countEl = countRef.current!

    const works: Work[] = projects.map((p) => {
      const tr = t.projects[p.id as keyof typeof t.projects]
      return {
        src: p.image,
        ratio: `${p.width}/${p.height}`,
        shape:
          p.width === p.height ? ' square' : p.width > p.height ? ' wide' : p.height / p.width >= 1.6 ? ' tall' : '',
        cat: t.categories[p.category],
        title: tr?.title ?? p.title,
        client: tr?.client ?? p.client,
        go: p.category,
      }
    })
    for (let s = works.length - 1; s > 0; s--) {
      const j = Math.floor(Math.random() * (s + 1))
      ;[works[s], works[j]] = [works[j], works[s]]
    }
    totalRef.current!.textContent = pad(works.length)

    const preload = (i: number) => {
      const w = works[i % works.length]
      if (w) new Image().src = small(w.src)
    }

    const MAX = 6
    const DELAY = 720
    let idx = 0
    let z = 1
    let timer: number | undefined
    let tcTimer: number | undefined
    let frames = 0
    const timeouts = new Set<number>()
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timeouts.delete(id)
        fn()
      }, ms)
      timeouts.add(id)
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function make(w: Work, instant: boolean) {
      const el = document.createElement('article')
      el.className = 'card' + w.shape
      el.style.zIndex = String(z++)
      const ang = rnd(0, Math.PI * 2)
      el.style.setProperty('--x', rnd(-20, 20).toFixed(1) + '%')
      el.style.setProperty('--y', rnd(-12, 12).toFixed(1) + '%')
      el.style.setProperty('--r', rnd(-14, 14).toFixed(1) + 'deg')
      el.style.setProperty('--fx', (Math.cos(ang) * 150).toFixed(0) + '%')
      el.style.setProperty('--fy', (Math.sin(ang) * 150).toFixed(0) + '%')
      el.style.setProperty('--fr', rnd(-45, 45).toFixed(0) + 'deg')
      if (instant) el.classList.add('landed')
      else
        el.addEventListener('animationend', (e) => {
          if (e.animationName === 'land' || e.animationName === 'card-fade') el.classList.add('landed')
        })
      el.innerHTML =
        '<div class="shot" style="aspect-ratio:' + w.ratio + '"><img src="' + esc(small(w.src)) +
        '" alt="' + esc(w.title + ' — ' + w.client) + '" decoding="async"></div>' +
        '<div class="card-label">' + esc(w.cat) + '</div>'
      el.setAttribute('aria-label', w.cat + ': ' + w.title + ', ' + w.client)
      el.addEventListener('click', () => {
        location.hash = w.go
      })
      return el
    }

    function add(instant: boolean) {
      const w = works[idx % works.length]
      mat.appendChild(make(w, instant))
      preload(idx + 1)
      preload(idx + 2)
      idx++
      countEl.textContent = pad(((idx - 1) % works.length) + 1)
      const cards = mat.querySelectorAll('.card:not(.leaving)')
      if (cards.length > MAX) {
        const old = cards[0]
        old.classList.add('leaving')
        later(() => old.remove(), 460)
      }
    }

    function tick() {
      frames++
      const f = frames % 25
      const s = Math.floor(frames / 25)
      tc.textContent = '00:' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f)
    }

    function start() {
      // With reduced motion the pile still changes, just slower and by fading (see the CSS); the glitch stays off
      if (!timer) timer = window.setInterval(() => add(false), reduce ? DELAY * 3 : DELAY)
      if (!tcTimer) tcTimer = window.setInterval(tick, 40)
    }
    function stop() {
      window.clearInterval(timer)
      timer = undefined
      window.clearInterval(tcTimer)
      tcTimer = undefined
    }

    const TYPES = ['g-vhs', 'g-rgb', 'g-tear', 'g-static', 'g-hsync']
    const clearG = () => mat.classList.remove('glitch', ...TYPES)
    function burst(n: number) {
      if (n <= 0) return clearG()
      const dur = Math.round(rnd(90, 190))
      const type = TYPES[Math.floor(Math.random() * TYPES.length)]
      clearG()
      void mat.offsetWidth
      mat.style.setProperty('--gd', dur + 'ms')
      mat.classList.add('glitch', type)
      later(() => {
        clearG()
        later(() => burst(n - 1), rnd(30, 110))
      }, dur)
    }
    function glitch() {
      if (!reduce && !document.hidden) burst(1 + Math.floor(Math.random() * 2))
      later(glitch, rnd(2500, 5000))
    }
    later(glitch, 1600)

    for (let i = 0; i < 4; i++) add(true)
    start()
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      timeouts.forEach((id) => window.clearTimeout(id))
      document.removeEventListener('visibilitychange', onVis)
      clearG()
      mat.querySelectorAll('.card').forEach((c) => c.remove())
    }
  }, [t])

  return (
    <section className="mat" id="mat" aria-label={t.mat.label} ref={matRef}>
      <div className="gfx" aria-hidden="true"></div>
      <div className="noise" aria-hidden="true"></div>
      <div className="vhs" aria-hidden="true"></div>
      <div className="mat-bar mono">
        <span className="rec">
          <i aria-hidden="true"></i>
          {t.hero.viewfinderRec}
        </span>
        <span className="tc" ref={tcRef} dir="ltr">
          00:00:00:00
        </span>
      </div>
      <div className="mat-foot mono">
        {t.mat.project} <span className="tc" ref={countRef}>01</span> / <span ref={totalRef}>01</span>
      </div>
    </section>
  )
}
