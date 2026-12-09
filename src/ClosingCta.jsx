import { useTranslation } from 'react-i18next'
import { APP_REGISTER_URL } from './links.js'

/* Abschluss-Band mit dem Primär-CTA – am Ende der Startseite und der
   Wissens-Artikel. */
export default function ClosingCta() {
  const { t } = useTranslation()
  return (
    <section className="closing">
      <h2 className="closing__title">{t('cta.h2')}</h2>
      <p className="closing__text">{t('cta.text')}</p>
      {/* Kein Sekundär-Link am Seitenende: die Beispiele liegen weiter oben,
          und der Text nennt die Beispieldaten im Gratis-Konto. */}
      <div className="closing__ctas cta-row">
        <a className="btn btn-primary" href={APP_REGISTER_URL}>{t('hero.cta1')}</a>
      </div>
    </section>
  )
}
