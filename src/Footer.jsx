import { useTranslation } from 'react-i18next'
import { Brand, SwissCross } from './Brand.jsx'
import { resetConsent } from './consent.js'
import { APP_TERMS_URL } from './links.js'
import { APP_LOGIN_URL } from './links.js'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="inner">
        <div className="footer__grid">
          <div className="footer__brand">
            <Brand variant="light" />
            <p className="footer__claim">{t('footer.claim')}</p>
            <span className="footer__madein">
              <SwissCross /> {t('footer.madein')}
            </span>
          </div>
          <div className="footer__col">
            <span className="footer__label">{t('footer.c1')}</span>
            <a href="/#features">{t('nav.features')}</a>
            <a href="/#pricing">{t('nav.pricing')}</a>
            <a href="/software-immobilienbewertung/">{t('nav.valuation')}</a>
            <a href={APP_LOGIN_URL}>{t('nav.login')}</a>
          </div>
          <div className="footer__col">
            <span className="footer__label">{t('footer.c2')}</span>
            {/* Interne Links mit Schrägstrich: so liefert Nginx die Seite
                direkt aus statt erst auf /kontakt/ umzuleiten. */}
            <a href="/wissen/">{t('nav.knowledge')}</a>
            <a href="/ueber-uns/">{t('nav.about')}</a>
            <a href="/kontakt/">{t('footer.contact')}</a>
          </div>
          <div className="footer__col">
            <span className="footer__label">{t('footer.c3')}</span>
            <a href="/impressum/">{t('footer.imprint')}</a>
            <a href="/datenschutz/">{t('footer.privacy')}</a>
            <a href={APP_TERMS_URL}>{t('footer.terms')}</a>
            <button
              type="button"
              className="footer__linkbtn"
              onClick={() => resetConsent()}
            >
              {t('footer.cookieSettings')}
            </button>
          </div>
        </div>
        <div className="footer__copy">{t('footer.copy')}</div>
      </div>
    </footer>
  )
}
