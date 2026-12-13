import { useLocale } from '../../i18n/LocaleContext'

export default function Poster() {
  const { t } = useLocale()
  const h = t.hero
  return (
    <section className="poster">
      <div className="meta-row mono">
        <span className="status">
          <span className="dot" aria-hidden="true"></span>
          {h.statusAvailable}
        </span>
        <span>{h.locationYear}</span>
      </div>
      <h1>
        {h.firstName}
        <span className="me">
          <img src="assets/me-sm.webp" alt={h.photoLabel} width={720} height={919} />
          <span className="sticker">{h.bubble}</span>
        </span>
        {h.lastName}
      </h1>
      <p className="role">
        {h.roleMain} <em>{h.roleAmp}</em> <span className="u">{h.roleVideo}</span>
      </p>
    </section>
  )
}
