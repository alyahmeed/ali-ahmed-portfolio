import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { aiFilms, bookOrder, devProjects, fbReels, shelfOrder, whatsappHref } from '../../data/portfolio'
import type { ShelfKey } from '../../data/portfolio'
import { useLocale } from '../../i18n/LocaleContext'
import { shelf } from './shelves'
import type { Item } from './shelves'
import { small, PHONE } from '../../lib/small'

const pad = (n: number) => String(n).padStart(2, '0')

/** Video page: a small stats strip for the most-watched Facebook reels. */
function ReelStats() {
  const { t, locale } = useLocale()
  const r = t.fbReels
  const fmt = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })
  const total = fbReels.reduce((a, x) => a + x.views, 0)
  return (
    <section className="rs" aria-label={r.eyebrow}>
      <div className="rs-head">
        <span className="mono">
          {r.eyebrow}
          <span className="rs-organic">{r.organic}</span>
        </span>
        <p>
          <strong>{fmt.format(total)}</strong> {r.total.replace('{n}', String(fbReels.length))}
        </p>
      </div>
      <ol className="rs-list">
        {fbReels.map((x, i) => (
          <li key={x.id}>
            <div className="rs-embed">
              <iframe
                src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(x.url)}&show_text=false&width=360`}
                title={`${r.player}: ${r.items[x.id]}`}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
            <a className="rs-card" href={x.url} target="_blank" rel="noopener">
              <span className="rs-rank mono">{pad(i + 1)}</span>
              <span className="rs-views">
                <strong>{fmt.format(x.views)}</strong>
                <span className="mono">{r.views}</span>
              </span>
              <span className="rs-title">{r.items[x.id]}</span>
              <span className="rs-foot mono">
                <span>
                  ♥ {fmt.format(x.reactions)} {r.reactions}
                </span>
                <span>
                  {r.watch} <span className="flip">↗</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Lightbox({ items, index, onClose, onGo }: { items: Item[]; index: number; onClose: () => void; onGo: (i: number) => void }) {
  const { t } = useLocale()
  const closeRef = useRef<HTMLButtonElement>(null)
  const it = items[index]
  const multi = items.length > 1

  useEffect(() => {
    const last = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      last?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onGo(index + 1)
      else if (e.key === 'ArrowLeft') onGo(index - 1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, onClose, onGo])

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      dir="ltr"
      onClick={(e) => {
        const c = (e.target as HTMLElement).className
        if (c === 'lb' || c === 'lb-stage') onClose()
      }}
    >
      <button className="lb-x" type="button" aria-label={t.catview.close} onClick={onClose} ref={closeRef}>
        ×
      </button>
      <button className="lb-nav prev" type="button" aria-label={t.catview.prev} hidden={!multi} onClick={() => onGo(index - 1)}>
        ←
      </button>
      <div className="lb-stage">
        {it.video ? (
          <video controls autoPlay playsInline poster={it.poster} src={it.video}></video>
        ) : (
          <img src={it.src} alt={`${it.title} — ${it.client}`} />
        )}
      </div>
      <button className="lb-nav next" type="button" aria-label={t.catview.next} hidden={!multi} onClick={() => onGo(index + 1)}>
        →
      </button>
      <div className="lb-cap mono">
        {it.title} / {it.client}
        {'   '}
        {index + 1} {t.catview.of} {items.length}
      </div>
    </div>
  )
}

export default function CatView({ k }: { k: ShelfKey }) {
  const { t } = useLocale()
  const s = shelf(k, t)
  const [open, setOpen] = useState<number | null>(null)
  const n = s.items.length

  useEffect(() => setOpen(null), [k])
  const go = useCallback((i: number) => setOpen(((i % n) + n) % n), [n])
  const close = useCallback(() => setOpen(null), [])

  const card = (it: Item, i: number, row = false) => (
    <button
      className="item"
      type="button"
      key={it.video ?? it.src ?? i}
      onClick={() => setOpen(i)}
      style={row && it.ar ? ({ flex: `${it.ar} 1 ${Math.round(it.ar * 260)}px`, '--ar': it.ar } as CSSProperties) : undefined}
    >
      <div className="item-media">
        {it.video ? (
          <>
            <img src={it.poster} alt={`${it.title} — ${it.client}`} loading="lazy" width={540} height={960} />
            <span className="play-badge">{t.catview.playSound}</span>
          </>
        ) : (
          <picture>
            <source media={PHONE} srcSet={small(it.src!)} />
            <img
              src={it.src}
              alt={`${it.title} — ${it.client}`}
              loading="lazy"
              decoding="async"
              width={1000}
              height={it.ar ? Math.round(1000 / it.ar) : undefined}
            />
          </picture>
        )}
      </div>
      <div className="item-cap">
        <span className="item-title">{it.title}</span>
        <span className="item-client">{it.client}</span>
      </div>
    </button>
  )
  // Book covers: one section per book. The lightbox still walks every cover, so items keep their page-wide index.
  const books = s.items.some((it) => it.book)
    ? bookOrder
        .map((b) => ({ b, list: s.items.map((it, i) => [it, i] as const).filter(([it]) => it.book === b).sort(([a], [c]) => Number((a.ar ?? 1) >= 1) - Number((c.ar ?? 1) >= 1)) }))
        .filter((g) => g.list.length > 0)
    : null

  return (
    <section className="catview" id="catview">
      <div className="cv-top mono">
        <a className="back" href="#work">
          {t.catview.back}
        </a>
        <span>
          {pad(n)} {n === 1 ? t.catview.project : t.catview.projects}
        </span>
      </div>
      <h1 className="cv-title">{s.title}</h1>
      <p className="cv-blurb">{s.blurb}</p>
      <nav className="cv-tabs" aria-label="Work categories">
        {shelfOrder.map((key) => (
          <a key={key} href={`#${key}`} aria-current={key === k ? 'page' : undefined}>
            {shelf(key, t).title}
          </a>
        ))}
      </nav>
      {k === 'editing' && <ReelStats />}
      {n === 0 ? (
        <div className={'cv-grid' + (s.wide ? ' wide' : '')}>
          <div className="empty">
            <strong>{t.catview.emptyTitle}</strong>
            <span>{t.catview.emptyBody}</span>
            <a className="btn btn-ink" href={whatsappHref} target="_blank" rel="noopener">
              {t.catview.emptyCta}
            </a>
          </div>
        </div>
      ) : k === 'ai' ? (
        <div className="dev-list">
          {aiFilms.map((f, i) => (
            <article className={f.ar < 1 ? 'dev film tall' : 'dev film'} key={f.id}>
              <button className="item" type="button" onClick={() => setOpen(i)}>
                <div className="item-media">
                  <picture>
                    <source media={PHONE} srcSet={small(f.poster)} />
                    <img src={f.poster} alt={t.aiFilms[f.id].title} loading="lazy" width={f.ar < 1 ? 720 : 1280} height={f.ar < 1 ? 1280 : 720} />
                  </picture>
                  <span className="play-badge">{t.catview.playSound}</span>
                </div>
              </button>
              <div className="dev-body">
                <p className="film-meta mono">
                  {t.aiFilms[f.id].client} · <bdi>{f.time}</bdi>
                </p>
                <h2 className="dev-title">{t.aiFilms[f.id].title}</h2>
                <p className="dev-desc">{t.aiFilms[f.id].desc}</p>
                <ul className="dev-stack mono">
                  {f.stack.map((x) => (
                    <li key={x} dir="ltr">{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : k === 'web' ? (
        <div className="dev-list">
          {devProjects.map((d) => (
            <article className="dev" key={d.id}>
              <a className="dev-shot" href={d.live} target="_blank" rel="noopener">
                <picture>
                  <source media={PHONE} srcSet={small(d.image)} />
                  <img src={d.image} alt={t.dev[d.id].title} loading="lazy" width={1440} height={900} />
                </picture>
              </a>
              <div className="dev-body">
                <h2 className="dev-title">{t.dev[d.id].title}</h2>
                <p className="dev-desc">{t.dev[d.id].desc}</p>
                <ul className="dev-stack mono">
                  {d.stack.map((x) => (
                    <li key={x} dir="ltr">{x}</li>
                  ))}
                </ul>
                <div className="dev-links">
                  <a className="btn btn-ink btn-sm" href={d.live} target="_blank" rel="noopener">
                    {t.catview.live} <span className="flip">↗</span>
                  </a>
                  <a className="btn btn-sm" href={d.repo} target="_blank" rel="noopener">
                    {t.catview.code}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : books ? (
        books.map(({ b, list }) => (
          <section className="cv-book" key={b}>
            <h2 className="cv-book-title">
              {t.catview.books[b]}
              <span className="mono">{pad(list.length)}</span>
            </h2>
            <div className="cv-row">{list.map(([it, i]) => card(it, i, true))}</div>
          </section>
        ))
      ) : (
        <div className={'cv-grid' + (s.wide ? ' wide' : '') + (k === 'editing' ? ' reels' : '')}>{s.items.map((it, i) => card(it, i))}</div>
      )}
      {open !== null && n > 0 && <Lightbox items={s.items} index={open} onClose={close} onGo={go} />}
    </section>
  )
}
