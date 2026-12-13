import { navLinks, whatsappHref } from '../../data/portfolio'
import { useLocale } from '../../i18n/LocaleContext'

export default function Nav() {
  const { t, locale, toggleLocale } = useLocale()
  return (
    <header className="nav">
      <a className="logo" href="#" aria-label={`${t.header.brand}, home`}>
        <span className="logo-mark" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </span>
        {t.header.brand}
      </a>
      <ul className="nav-links">
        {navLinks.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{t.header[l.key]}</a>
          </li>
        ))}
      </ul>
      <div className="nav-end">
        <button
          className="lang"
          type="button"
          onClick={toggleLocale}
          aria-label={t.common.language}
          lang={locale === 'en' ? 'ar' : 'en'}
        >
          {locale === 'en' ? 'ع' : 'EN'}
        </button>
        <a className="btn btn-sm" href={whatsappHref} target="_blank" rel="noopener">
          {t.header.letsTalk}{' '}
          <span className="arrow flip" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </header>
  )
}
