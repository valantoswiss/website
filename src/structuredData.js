/* Strukturierte Daten (schema.org, JSON-LD) für Suchmaschinen und KI-Suchsysteme.
   Wird von <Seo> (src/Seo.jsx) in jede vorgerenderte Seite eingebettet.

   Die Angaben spiegeln die sichtbaren Inhalte: Organisation aus dem Impressum,
   Funktionen und Preise aus src/locales/de.json (pricing.plans, features.items).
   Ändern sich Preise, Obergrenzen oder Pakete dort, hier und in public/llms.txt
   nachziehen. Preise gelten pro Benutzer und Monat mit Obergrenze je Paket und
   Bürostandort (Stand 17.10.2026). */

import de from './locales/de.json'
import {
  article as altersentwertung,
  DATE_PUBLISHED,
  PATH as ARTICLE_PATH,
} from './content/altersentwertung.js'

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://valanto.ch').replace(/\/$/, '')

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Valanto',
  legalName: 'Felsberg Consulting GmbH',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon-512.png`,
  email: 'info@valanto.ch',
  vatID: 'CHE-172.827.128',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Felsbergstrasse 2',
    postalCode: '8625',
    addressLocality: 'Gossau ZH',
    addressCountry: 'CH',
  },
  areaServed: 'CH',
  knowsLanguage: 'de',
}

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Valanto',
  inLanguage: 'de-CH',
  publisher: { '@id': organization['@id'] },
}

/* `price`/`priceCurrency` direkt am Offer sind Googles Pflichtfelder für
   SoftwareApplication; die UnitPriceSpecification trägt zusätzlich den
   Bezug «pro Benutzer und Monat» und «exkl. MwSt.». Ein Software-Rich-Result
   zeigt Google erst mit `review` oder `aggregateRating` – die gibt es (noch)
   nicht auf der Website, und erfunden werden sie nicht. */
function plan(name, price, description) {
  return {
    '@type': 'Offer',
    name,
    description,
    url: `${SITE_URL}/#pricing`,
    availability: 'https://schema.org/InStock',
    price,
    priceCurrency: 'CHF',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: 'CHF',
      unitText: 'pro Benutzer und Monat',
      valueAddedTaxIncluded: false,
    },
  }
}

export const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: 'Valanto',
  url: `${SITE_URL}/`,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Immobiliensoftware',
  operatingSystem: 'Web',
  inLanguage: 'de-CH',
  countriesSupported: 'CH',
  description:
    'Schweizer Immobiliensoftware für Vermarkter und Bewerter: Liegenschaften erfassen, ' +
    'Verkehrswert-Bewertungen mit Gutachten-Dossier als PDF, Neubauprojekte, ' +
    'Landingpages und Verkäufer-Portal – in einem Werkzeug. Entwickelt und gehostet ' +
    'in der Schweiz, datenschutzkonform nach revDSG.',
  featureList: [
    'Liegenschaften erfassen – alle Objekte mit vollständigem Dossier an einem Ort',
    'Bewertungen mit Dossier – Verkehrswert nach Realwert mit Altersentwertung nach Bauteilen ' +
      '(auch für mehrere Gebäude), Ertragswert, Barwert und Residualwert, inkl. SIREA-Lageklassen, Baurecht, ' +
      'Wohnrecht, Nutzniessung und Standortdaten aus Bundesquellen; Gutachten als PDF',
    'Neubauprojekte – Projekte anlegen, Einheiten erfassen, Verkaufsstand im Blick',
    'Landingpages – eigene Vermarktungsseite für jedes Objekt',
    'Verkäufer-Portal – Verkäufer sehen den Stand jederzeit selbst',
  ],
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Immobilienvermarkter (Makler) und Immobilienbewerter in der Schweiz',
  },
  publisher: { '@id': organization['@id'] },
  offers: [
    plan(
      'Testzugang',
      0,
      'Einmaliger Testzugang pro Firma: unverbindlich testen mit je einer Liegenschaft, ' +
        'einer Bewertung und einem Neubauprojekt, ohne Kreditkarte und ohne Ablaufdatum. Für produktives Arbeiten ' +
        'braucht jeder aktive Sitzplatz ein bezahltes Paket.',
    ),
    plan(
      'Vermarkter',
      70,
      'Liegenschaften und Dossier, Neubauprojekte, Landingpages, Verkäufer-Portal. ' +
        'Max. CHF 200 pro Bürostandort und Monat.',
    ),
    plan(
      'Bewerter',
      90,
      'Unlimitierte Bewertungen nach Realwert, Ertragswert, Barwert und Residualwert (inkl. Baurecht, Wohnrecht, Nutzniessung, ' +
        'SIREA-Lageklassen, Bundes-Standortdaten und Textbausteinen), unlimitierte Gutachten-Dossiers als PDF ' +
        '(keine Gebühr pro Gutachten). Max. CHF 300 pro Bürostandort und Monat.',
    ),
    plan(
      'Spezialist',
      140,
      'Alles aus Vermarkter plus Bewertungen mit Dossier (Realwert, Ertragswert, Barwert, ' +
        'Residualwert) – für alle, die beides machen. ' +
        'Max. CHF 450 pro Bürostandort und Monat.',
    ),
  ],
}

/* FAQPage aus denselben Locale-Texten wie die Sektion «Fragen und Antworten»
   (de.json, faq.items). Die Seite liefert DE aus, Fragen und Antworten sind
   damit zeichengleich zur Seite. public/llms.txt führt dieselben acht Paare. */
export const faqPage = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  url: `${SITE_URL}/#faq`,
  inLanguage: 'de-CH',
  isPartOf: { '@id': website['@id'] },
  mainEntity: de.faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

/* Wissens-Artikel «Altersentwertung nach Bauteilen» (src/pages/WissenArtikel.jsx):
   Article und FAQPage aus demselben Text wie die Seite (src/content/
   altersentwertung.js) – Fragen und Antworten sind zeichengleich. Autorin ist
   die Organisation; eine Person nennt der Artikel nicht. */
const articleUrl = `${SITE_URL}${ARTICLE_PATH}`

export const knowledgeArticle = {
  '@type': 'Article',
  '@id': `${articleUrl}#article`,
  headline: altersentwertung.title,
  description: altersentwertung.metaDescription,
  url: articleUrl,
  mainEntityOfPage: articleUrl,
  inLanguage: 'de-CH',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_PUBLISHED,
  author: { '@id': organization['@id'] },
  publisher: { '@id': organization['@id'] },
  isPartOf: { '@id': website['@id'] },
  image: `${SITE_URL}/og-image.png`,
}

export const knowledgeFaqPage = {
  '@type': 'FAQPage',
  '@id': `${articleUrl}#faq`,
  url: articleUrl,
  inLanguage: 'de-CH',
  isPartOf: { '@id': website['@id'] },
  mainEntity: altersentwertung.faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

/* Seite «Software für Immobilienbewertung» (src/pages/
   SoftwareImmobilienbewertung.jsx): WebPage mit dem Produkt als Hauptthema
   und Brotkrumen Start › Seite. Titel und Beschreibung sind dieselben
   Locale-Texte wie im <head> (valuationPage in de.json, freigegeben 13.12.2026).
   Das SoftwareApplication-Schema hängt die Seite zusätzlich an, damit das
   referenzierte @id auf der Seite selbst aufgelöst wird. */
export const VALUATION_PATH = '/software-immobilienbewertung/'
const valuationUrl = `${SITE_URL}${VALUATION_PATH}`

export const valuationPage = {
  '@type': 'WebPage',
  '@id': `${valuationUrl}#webpage`,
  url: valuationUrl,
  name: de.valuationPage.metaTitle,
  description: de.valuationPage.metaDescription,
  inLanguage: 'de-CH',
  isPartOf: { '@id': website['@id'] },
  about: { '@id': softwareApplication['@id'] },
  mainEntity: { '@id': softwareApplication['@id'] },
  breadcrumb: { '@id': `${valuationUrl}#breadcrumb` },
  publisher: { '@id': organization['@id'] },
}

/* Platzhalter {{bewerter}}, {{bewerterMax}}, {{spezialist}}, {{spezialistMax}}
   in den Preis-Texten der Seite: Beträge aus pricing.plans (Reihenfolge
   Vermarkter, Bewerter, Spezialist), die Obergrenze als «CHF 300.–» aus cap. */
export function priceVars(plans) {
  const [, bewerter = {}, spezialist = {}] = plans
  const max = (cap = '') => cap.match(/CHF\s*[\d'’.]+–?/)?.[0] ?? cap
  return {
    bewerter: bewerter.price,
    bewerterMax: max(bewerter.cap),
    spezialist: spezialist.price,
    spezialistMax: max(spezialist.cap),
  }
}

const interpolate = (text, vars) => text.replace(/{{(\w+)}}/g, (m, key) => vars[key] ?? m)

export const valuationBreadcrumb = {
  '@type': 'BreadcrumbList',
  '@id': `${valuationUrl}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Valanto', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: de.valuationPage.h1, item: valuationUrl },
  ],
}

/* FAQPage der Bewertungs-Seite aus denselben Locale-Texten (valuationPage.faq),
   Preise wie auf der Seite eingesetzt – zeichengleich zum sichtbaren Text.
   Antworten mit mehreren Absätzen werden mit Leerzeile zusammengefügt. */
const valuationPrices = priceVars(de.pricing.plans)

export const valuationFaqPage = {
  '@type': 'FAQPage',
  '@id': `${valuationUrl}#faq`,
  url: valuationUrl,
  inLanguage: 'de-CH',
  isPartOf: { '@id': website['@id'] },
  mainEntity: de.valuationPage.faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: [].concat(a).map((part) => interpolate(part, valuationPrices)).join('\n\n'),
    },
  })),
}
