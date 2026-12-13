import { useTranslation } from 'react-i18next'
import { APP_REGISTER_URL } from './links.js'

/* Abschluss-Band mit dem Primär-CTA – am Ende der Startseite und der
   Wissens-Artikel. Die Seite «Software für Immobilienbewertung» übergibt
   eigenen Titel, Text und Button-Beschriftung; ohne Props gilt der
   Standardtext aus cta.* und hero.cta1. */
export default function ClosingCta({ title, paragraphs, cta } = {}) {
  const { t } = useTranslation()
  const texts = paragraphs ?? [t('cta.text')]
  return (
    <section className="closing">
      <h2 className="closing__title">{title ?? t('cta.h2')}</h2>
      {texts.map((text) => (
        <p className="closing__text" key={text}>{text}</p>
      ))}
      {/* Kein Sekundär-Link am Seitenende: die Beispiele liegen weiter oben,
          und der Text nennt die Beispieldaten im Testzugang. */}
      <div className="closing__ctas cta-row">
        <a className="btn btn-primary" href={APP_REGISTER_URL}>{cta ?? t('hero.cta1')}</a>
      </div>
    </section>
  )
}
