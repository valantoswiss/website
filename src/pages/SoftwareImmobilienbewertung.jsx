import { useTranslation } from 'react-i18next'
import { FileDown } from 'lucide-react'
import Seo from '../Seo.jsx'
import ClosingCta from '../ClosingCta.jsx'
import { PATH as ARTICLE_PATH } from '../content/altersentwertung.js'
import { SAMPLE_REPORT_URL, SHOW_SAMPLE_REPORT } from '../links.js'
import {
  priceVars,
  softwareApplication,
  valuationBreadcrumb,
  valuationFaqPage,
  valuationPage,
  VALUATION_PATH,
} from '../structuredData.js'

/**
 * Landingpage «Software für Immobilienbewertung» (SEO, Dezember 2026).
 *
 * DE-Texte (Locales, Schlüssel valuationPage) von Fabian am 13.12.2026
 * freigegeben (PR #52); FR/EN sind Übersetzungs-Entwürfe (Sprachumschalter
 * aus). Belegt aus der Website und der App (Hilfe
 * resources/help/de/03-bewertung.md und 05-team-und-pakete.md,
 * LocationDataTopic.php, config/geodata.php, ParcelDataFinder.php,
 * OerebExtractParser.php, MicroLocationFinder.php; origin/main 13.12.2026).
 *
 * Die Preise kommen aus pricing.plans (priceVars), damit sie nicht
 * auseinanderlaufen. Layout und Klassen wie die Wissens-Artikel.
 */

function Point({ term, text }) {
  return (
    <li>
      <strong>{term}</strong> {text}
    </li>
  )
}

function Paragraphs({ items }) {
  return items.map((text) => <p key={text}>{text}</p>)
}

export default function SoftwareImmobilienbewertung() {
  const { t } = useTranslation()
  const p = (key, opts) => t(`valuationPage.${key}`, opts)
  const list = (key, opts) => t(`valuationPage.${key}`, { ...opts, returnObjects: true })
  const prices = priceVars(t('pricing.plans', { returnObjects: true }))

  return (
    <>
      <Seo
        title={p('metaTitle')}
        description={p('metaDescription')}
        path={VALUATION_PATH}
        jsonLd={[valuationPage, valuationBreadcrumb, softwareApplication, valuationFaqPage]}
      />
      <div className="article-page">
        <div className="article-page__inner">
          <article className="article">
            <header className="article__head">
              <h1>{p('h1')}</h1>
            </header>

            <p className="article__lead">{p('lead')}</p>
            <p>{p('lead2')}</p>
            <p className="article__summary">
              <strong>{p('summary.term')}</strong> {p('summary.text')}
            </p>

            <h2>{p('approach.h2')}</h2>
            <Paragraphs items={list('approach.paragraphs')} />

            <h2>{p('methods.h2')}</h2>
            <ul className="article__points">
              {list('methods.items').map((item) => (
                <Point key={item.term} {...item} />
              ))}
            </ul>
            <p>{p('methods.note')}</p>
            <p>
              {p('methods.articleIntro')}{' '}
              <a href={ARTICLE_PATH}>{p('methods.articleLink')}</a>
            </p>

            <h2>{p('location.h2')}</h2>
            <Paragraphs items={list('location.paragraphs')} />

            <h2>{p('federal.h2')}</h2>
            <p>{p('federal.intro')}</p>
            <p>{p('federal.listIntro')}</p>
            <ul className="article__points">
              {list('federal.items').map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{p('federal.outro')}</p>

            <h2>{p('report.h2')}</h2>
            <Paragraphs items={list('report.paragraphs')} />
            {/* Derselbe Download wie beim Hero-Deckblatt; keine neuen
                Vorschaubilder, solange das Musterobjekt offen ist. */}
            {SHOW_SAMPLE_REPORT && (
              <p>
                <a className="cta-textlink article__download" href={SAMPLE_REPORT_URL} download>
                  <FileDown size={18} aria-hidden="true" />
                  {t('hero.coverDownload')}
                </a>
              </p>
            )}

            <h2>{p('pricing.h2')}</h2>
            <Paragraphs items={list('pricing.paragraphs', prices)} />
            <p>
              <a href="/#pricing">{p('pricing.link')}</a>
            </p>

            <h2>{p('faq.h2')}</h2>
            <div className="article__faq">
              {/* Eine Antwort ist ein String oder eine Liste von Absätzen;
                  das FAQPage-Schema fügt die Absätze mit Leerzeile zusammen. */}
              {list('faq.items', prices).map(({ q, a }) => (
                <div key={q} className="article__faq-item">
                  <h3>{q}</h3>
                  {[].concat(a).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
      <ClosingCta
        title={p('closing.h2')}
        paragraphs={list('closing.paragraphs')}
        cta={p('closing.cta')}
      />
    </>
  )
}
