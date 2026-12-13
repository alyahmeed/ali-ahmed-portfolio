import { useEffect } from 'react'

/** Blocks that ease in as they scroll into view. Siblings get a small stagger. */
const TARGETS = [
  '.pitch > *',
  '.shelf-head',
  '.cats > .cat',
  '.cv-top',
  '.cv-title',
  '.cv-blurb',
  '.cv-tabs',
  '.rs-head',
  '.rs-list > li',
  '.cv-book-title',
  '.cv-grid > .item',
  '.cv-row > .item',
  '.dev',
].join(',')

/**
 * Adds the reveal classes after each page render; `key` re-runs it when the page changes.
 * With reduced motion the CSS turns the slide into a plain fade.
 */
export function useReveal(key: unknown) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px', threshold: 0 },
    )
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      if (el.classList.contains('in')) return
      const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
      el.style.setProperty('--rv-d', `${(i % 6) * 70}ms`)
      el.classList.add('rv')
      io.observe(el)
    })
    // Safety net: when the page is scrolled to the end, show everything still waiting
    const onScroll = () => {
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2) return
      document.querySelectorAll('.rv:not(.in)').forEach((el) => el.classList.add('in'))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [key])
}
