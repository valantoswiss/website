import { useTranslation } from 'react-i18next'
import { FileDown } from 'lucide-react'
import Seo from '../Seo.jsx'
import ClosingCta from '../ClosingCta.jsx'
import { PATH as ARTICLE_PATH } from '../content/altersentwertung.js'
import { SAMPLE_REPORT_URL } from '../links.js'
import {
  softwareApplication,
  valuationBreadcrumb,
  valuationPage,
  VALUATION_PATH,
} from '../structuredData.js'

/**
 * Landingpage «Software für Immobilienbewertung» (SEO, Dezember 2026).
 *
 * ENTWURF: Alle sichtbaren Texte (Locales, Schlüssel valuationPage) sind
 * Entwürfe und von Fabian freizugeben. Belegt sind sie aus der Website
 * (Startseite, FAQ, Preise) und der App (Hilfe resources/help/de/
 * 03-bewertung.md, SireaLageklassen.php, MicroLocationFinder.php,
 * config/oereb.php, Stand origin/main 13.12.2026).
 *
 * Abgrenzung zu automatischen Schätzungen bewusst sachlich und ohne Namen.
 * Die Preise kommen aus pricing.plans, damit sie nicht auseinanderlaufen.
 * Layout und Klassen wie die Wissens-Artikel (Lesespalte, eckige Marken).
 */

function Point({ term, text }) {
  return (
    <li>
      <strong>{term}</strong> {text}
    </li>
  )
}

export default function SoftwareImmobilienbewertung() {
  const { t } = useTranslation()
  const p = (key, opts) => t(`valuationPage.${key}`, opts)
  const plans = t('pricing.plans', { returnObjects: true })
  // Reihenfolge wie auf der Startseite: Vermarkter, Bewerter, Spezialist.
  const [, bewerter = {}, spezialist = {}] = plans

  return (
    <>
      <Seo
        title={p('metaTitle')}
        description={p('metaDescription')}
        path={VALUATION_PATH}
        jsonLd={[valuationPage, valuationBreadcrumb, softwareApplication]}
      />
      <div className="article-page">
        <div className="article-page__inner">
          <article className="article">
            <header className="article__head">
              <h1>{p('h1')}</h1>
            </header>

            <p className="article__lead">{p('lead')}</p>
            <p className="article__summary">
              <strong>{p('summary.term')}</strong> {p('summary.text')}
            </p>

            <h2>{p('approach.h2')}</h2>
            {p('approach.paragraphs', { returnObjects: true }).map((text) => (
              <p key={text}>{text}</p>
            ))}

            <h2>{p('methods.h2')}</h2>
            <ul className="article__points">
              {p('methods.items', { returnObjects: true }).map((item) => (
                <Point key={item.term} {...item} />
              ))}
            </ul>
            <p>{p('methods.note')}</p>
            <p>
              {p('methods.articleIntro')}{' '}
              <a href={ARTICLE_PATH}>{p('methods.articleLink')}</a>
            </p>

            <h2>{p('location.h2')}</h2>
            {p('location.paragraphs', { returnObjects: true }).map((text) => (
              <p key={text}>{text}</p>
            ))}

            <h2>{p('federal.h2')}</h2>
            <p>{p('federal.text')}</p>

            <h2>{p('report.h2')}</h2>
            <p>{p('report.text')}</p>
            {/* Derselbe Download wie beim Hero-Deckblatt; kein neues Musterobjekt. */}
            <p>
              <a className="cta-textlink article__download" href={SAMPLE_REPORT_URL} download>
                <FileDown size={18} aria-hidden="true" />
                {t('hero.coverDownload')}
              </a>
            </p>

            <h2>{p('pricing.h2')}</h2>
            <p>
              {p('pricing.text', {
                bewerter: bewerter.price,
                bewerterCap: bewerter.cap,
                spezialist: spezialist.price,
                spezialistCap: spezialist.cap,
              })}
            </p>
            <p>{p('pricing.trial')}</p>
            <p>
              <a href="/#pricing">{p('pricing.link')}</a>
            </p>
          </article>
        </div>
      </div>
      <ClosingCta />
    </>
  )
}
