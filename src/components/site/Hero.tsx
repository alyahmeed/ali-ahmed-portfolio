import { whatsappHref } from '../../data/portfolio'
import { useLocale } from '../../i18n/LocaleContext'
import Mat from './Mat'

const aiTools = ['Claude', 'ChatGPT', 'Flow', 'Magnific', 'Lovart', 'Higgsfield', 'Krea']

/** Renders `**bold**` spans inside a sentence. */
function rich(text: string) {
  return text.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))
}

export default function Hero() {
  const { t } = useLocale()
  const h = t.hero
  return (
    <main className="hero">
      <section className="pitch">
        <p className="lede">{rich(h.bioStitch)}</p>

        <div className="facts">
          <div className="fact">
            <strong>
              {h.statYears[0]}
              <sup>{h.statYears[1]}</sup>
              {h.statYears[2]}
            </strong>
            <span>{h.statYearsLabel}</span>
          </div>
          <div className="fact">
            <strong>
              {h.statTriple[0]}
              <sup>{h.statTriple[1]}</sup>
              {h.statTriple[2]}
            </strong>
            <span>{h.statTripleLabel}</span>
          </div>
        </div>

        <div>
          <div className="tools-label mono">{h.toolkitDaily}</div>
          <ul className="tools">
            <li className="t-pr">
              <b>Pr</b>Premiere Pro
            </li>
            <li className="t-ps">
              <b>Ps</b>Photoshop
            </li>
            <li className="t-ai">
              <b>Ai</b>Illustrator
            </li>
            <li className="t-id">
              <b>Id</b>InDesign
            </li>
            <li className="t-gen">
              <b>AI</b>
              {h.aiToolsChip}
            </li>
          </ul>
          <div className="ai-row">
            <span className="ai-label mono">{h.toolkitAi}</span>
            <ul className="ai-tools">
              {aiTools.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="actions">
          <a className="btn btn-ink" href="#work">
            {h.ctaWork}{' '}
            <span className="arrow" aria-hidden="true">
              ↓
            </span>
          </a>
          <a className="btn" href={whatsappHref} target="_blank" rel="noopener">
            {h.ctaStart}
          </a>
        </div>
      </section>

      <Mat />
    </main>
  )
}
