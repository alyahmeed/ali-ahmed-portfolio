import { contactCards, socials, whatsappHref } from '../../data/portfolio'
import { useLocale } from '../../i18n/LocaleContext'

export default function Footer() {
  const { t } = useLocale()
  const email = contactCards.find((c) => c.key === 'email')!
  return (
    <footer className="foot mono" id="contact">
      <span>
        © {t.footer.year} {t.footer.rights} / {t.about.location}
      </span>
      <span className="foot-links">
        <a href={whatsappHref} target="_blank" rel="noopener">
          {t.contact.whatsapp} <span dir="ltr">{t.contact.whatsappNumber}</span>
        </a>
        <a href={email.href}>{email.value}</a>
        {socials
          .filter((s) => s.key === 'behance' || s.key === 'facebook')
          .map((s) => (
            <a key={s.key} href={s.href} target="_blank" rel="noopener">
              {t.socials[s.key]}
            </a>
          ))}
        <a href="#work">{t.header.work}</a>
        <a href="#">{t.contact.backToTop} ↑</a>
      </span>
    </footer>
  )
}
