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
        <span className="first">{h.firstName}</span>
        <span className="me">
          <img src="assets/me.jpg" alt={h.photoLabel} width={1000} height={1277} />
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
