import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import Seo from '../Seo.jsx'
import { article, PATH } from '../content/altersentwertung.js'
import { VALUATION_PATH } from '../structuredData.js'

/**
 * Übersicht «Wissen». Vorerst ein Artikel; die Einleitung ist ein Platzhalter,
 * bis Fabian den Text liefert. Die Karte nimmt Titel, Stand und Lead direkt
 * aus dem Artikel – nur Deutsch, darum lang="de".
 */
export default function Wissen() {
  const { t, i18n } = useTranslation()

  return (
    <section className="article-page">
      <Seo
        title={t('knowledge.metaTitle')}
        description={t('knowledge.metaDescription')}
        path="/wissen/"
      />
      <div className="article-page__inner">
        <h1 className="knowledge__h1">{t('knowledge.h1')}</h1>
        <p className="knowledge__intro">{t('knowledge.intro')}</p>
        {/* Interner Link zur Bewertungs-Seite (SEO 12/2026, Text Entwurf). */}
        <p className="knowledge__related">
          {t('knowledge.valuationLinkIntro')}{' '}
          <a href={VALUATION_PATH}>{t('knowledge.valuationLink')}</a>
        </p>

        <ul className="knowledge__list">
          <li>
            {/* Linkname = Titel, sonst liest der Screenreader den ganzen Lead vor. */}
            <a className="knowledge__card" href={PATH} lang="de" aria-labelledby="wissen-karte-titel">
              <span className="knowledge__card-title" id="wissen-karte-titel">{article.title}</span>
              <span className="knowledge__card-stand">{article.stand}</span>
              <span className="knowledge__card-lead">{article.lead}</span>
              <span className="knowledge__card-more" lang={i18n.language}>
                {t('knowledge.read')}
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </span>
            </a>
            {i18n.language !== 'de' && (
              <p className="knowledge__langnote">{t('knowledge.germanOnly')}</p>
            )}
          </li>
        </ul>
      </div>
    </section>
  )
}
