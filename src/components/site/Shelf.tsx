import type { CSSProperties, ReactNode } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { shelf } from './shelves'
import type { ShelfKey } from '../../data/portfolio'
import { small } from '../../lib/small'

type Css = CSSProperties & Record<`--${string}`, string>

function Layer({ l, ar, img, height, children }: { l: string; ar: string; img?: string; height?: string; children?: ReactNode }) {
  const style: Css = { '--ar': ar, overflow: 'hidden' }
  if (height) style.height = height
  return (
    <span className={`layer ${l}`} style={style}>
      {img && <img className="thumb-img" src={small(img)} alt="" loading="lazy" decoding="async" />}
      {children}
    </span>
  )
}

function Cat({ k, color, deck, wide }: { k: ShelfKey; color: string; deck: ReactNode; wide?: boolean }) {
  const { t } = useLocale()
  const s = shelf(k, t)
  return (
    <a className={wide ? 'cat wide' : 'cat'} href={`#${k}`} style={{ '--c': color } as Css}>
      <div className="deck" aria-hidden="true">
        {deck}
      </div>
      <div className="cat-foot">
        <div>
          <div className="cat-name">{s.title}</div>
          <div className="cat-ext">{s.ext}</div>
        </div>
        <span className="go" aria-hidden="true">
          <span className="flip">→</span>
        </span>
      </div>
    </a>
  )
}

export default function Shelf() {
  const { t } = useLocale()
  const s = t.shelves
  return (
    <section className="shelf" id="work" aria-labelledby="shelf-title">
      <div className="shelf-head">
        <div>
          <span className="mono">{s.eyebrow}</span>
          <h2 id="shelf-title">
            {s.titleMain} <em>{s.titleAccent}</em>
            {s.titleEnd && ` ${s.titleEnd}`}
          </h2>
        </div>
        <p>{s.subtitle}</p>
      </div>

      <div className="cats">
        <Cat
          k="editing"
          color="var(--ink)"
          deck={
            <>
              <Layer l="l1" ar="9/16" img="assets/video-09.webp" />
              <Layer l="l2" ar="9/16" img="assets/video-03.webp" />
              <Layer l="l3" ar="9/16" img="assets/video-01.webp">
                <span className="m m-video m-play">
                  <i className="pl"></i>
                </span>
              </Layer>
            </>
          }
        />
        <Cat
          k="ai"
          wide
          color="var(--red)"
          deck={
            <>
              <Layer l="l1" ar="16/9" height="62%" img="assets/ai-bowling.webp" />
              <Layer l="l2" ar="16/9" height="62%" img="assets/ai-digilians.webp" />
              <Layer l="l3" ar="16/9" height="62%" img="assets/ai-thawab.webp">
                <span className="m m-video m-play">
                  <i className="pl"></i>
                </span>
              </Layer>
            </>
          }
        />
        <Cat
          k="social"
          color="var(--blue)"
          deck={
            <>
              <Layer l="l1" ar="1/1" img="assets/social-eid.jpg" />
              <Layer l="l2" ar="1/1" img="assets/social-thawab-umrah.webp" />
              <Layer l="l3" ar="1/1" img="assets/social-ferdaws-jummah.jpg" />
            </>
          }
        />
        <Cat
          k="men"
          color="var(--green)"
          deck={
            <>
              <Layer l="l1" ar="4/5" img="assets/men-hassan.webp" />
              <Layer l="l2" ar="4/5" img="assets/men-ali.webp" />
              <Layer l="l3" ar="4/5" img="assets/men-musab.webp" />
            </>
          }
        />
        <Cat
          k="certs"
          color="var(--blue)"
          deck={
            <>
              <Layer l="l1" ar="1600/1131" height="58%" img="assets/cert-09.webp" />
              <Layer l="l2" ar="1600/1131" height="58%" img="assets/cert-04.webp" />
              <Layer l="l3" ar="1600/1131" height="58%" img="assets/cert-01.webp" />
            </>
          }
        />
        <Cat
          k="print"
          color="var(--red)"
          deck={
            <>
              <Layer l="l1" ar="4/3" height="56%" img="assets/book-nabd-back.jpg" />
              <Layer l="l2" ar="4/3" height="56%" img="assets/book-majalis-front.jpg" />
              <Layer l="l3" ar="4/3" height="56%" img="assets/book-nabd-front.jpg" />
            </>
          }
        />
        <Cat
          k="web"
          wide
          color="var(--green)"
          deck={
            <>
              <Layer l="l1" ar="16/10" height="52%" img="assets/web-foodie.webp" />
              <Layer l="l2" ar="16/10" height="52%" img="assets/web-fixly.webp" />
              <Layer l="l3" ar="16/10" height="52%" img="assets/web-foodie.webp" />
            </>
          }
        />
      </div>
    </section>
  )
}
