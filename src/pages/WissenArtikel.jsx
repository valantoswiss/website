import { useTranslation } from 'react-i18next'
import Seo from '../Seo.jsx'
import ClosingCta from '../ClosingCta.jsx'
import { article as a, PATH } from '../content/altersentwertung.js'
import { knowledgeArticle, knowledgeFaqPage } from '../structuredData.js'

/**
 * Wissens-Artikel «Altersentwertung nach Bauteilen». Text in
 * src/content/altersentwertung.js (nur Deutsch). Rahmen (Brotkrumen, Hinweis)
 * kommt aus den Locales; der Artikel trägt lang="de", damit Screenreader und
 * Übersetzer ihn auch in der FR/EN-Fassung als Deutsch erkennen.
 */

function Lead({ term, text }) {
  return (
    <>
      <strong>{term}</strong> {text}
    </>
  )
}

/* Tabellen scrollen auf schmalen Schirmen horizontal im eigenen Rahmen
   (tabIndex: per Tastatur scrollbar), statt die Seite zu verbreitern. */
function TableWrap({ labelId, children }) {
  return (
    <div className="article__table" role="region" aria-labelledby={labelId} tabIndex={0}>
      {children}
    </div>
  )
}

export default function WissenArtikel() {
  const { t, i18n } = useTranslation()
  const b = a.bauteile
  const r = a.beispiel

  return (
    <>
      <Seo
        title={`${a.title} – Valanto`}
        description={a.metaDescription}
        path={PATH}
        jsonLd={[knowledgeArticle, knowledgeFaqPage]}
      />
      <div className="article-page">
        <div className="article-page__inner">
          <nav className="article__crumbs" aria-label={t('knowledge.crumbsLabel')}>
            <a href="/wissen/">{t('knowledge.h1')}</a>
          </nav>
          {i18n.language !== 'de' && (
            <p className="article__langnote">{t('knowledge.germanOnly')}</p>
          )}

          <article className="article" lang="de">
            <header className="article__head">
              <h1>{a.title}</h1>
              <p className="article__stand">{a.stand}</p>
            </header>

            <p className="article__lead">{a.lead}</p>
            <p className="article__summary">
              <Lead {...a.summary} />
            </p>

            <h2>{a.realwert.h2}</h2>
            {a.realwert.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}

            <h2>{a.pauschal.h2}</h2>
            {a.pauschal.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}

            <h2>{b.h2}</h2>
            <p>{b.intro}</p>
            <div className="article__formulas">
              {b.formulas.map((f) => (
                <p key={f}>{f}</p>
              ))}
            </div>
            <p>{b.afterFormulas}</p>

            <h3 id="tabelle-richtwerte">{b.tableTitle}</h3>
            <TableWrap labelId="tabelle-richtwerte">
              <table className="article__tbl article__tbl--values" aria-labelledby="tabelle-richtwerte">
                <thead>
                  <tr>
                    {b.tableHead.map((h, i) => (
                      <th key={h} scope="col" className={i === 1 ? 'num' : undefined}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.tableRows.map(([group, share, parts]) => (
                    <tr key={group}>
                      <th scope="row">{group}</th>
                      <td className="num">{share}</td>
                      <td>
                        <ul className="article__parts">
                          {parts.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
            {b.afterTable.map((p) => (
              <p key={p}>{p}</p>
            ))}

            <h2>{r.h2}</h2>
            <p>{r.intro}</p>
            <h3 id="tabelle-beispiel">{r.tableTitle}</h3>
            <TableWrap labelId="tabelle-beispiel">
              <table className="article__tbl article__tbl--example" aria-labelledby="tabelle-beispiel">
                <thead>
                  <tr>
                    {r.tableHead.map((h, i) => (
                      <th key={h} scope="col" className={i > 0 ? 'num' : undefined}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {r.tableRows.map(([group, ...cells]) => (
                    <tr key={group}>
                      <th scope="row">{group}</th>
                      {cells.map((c, i) => (
                        <td key={i} className="num">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">{r.tableTotal[0]}</th>
                    {r.tableTotal.slice(1).map((c, i) => (
                      <td key={i} className="num">
                        {c}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </TableWrap>

            <h3>{r.effectTitle}</h3>
            <div className="article__effect">
              {r.effect.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p>{r.outro}</p>

            <h2>{a.praxis.h2}</h2>
            <ul className="article__points">
              {a.praxis.items.map((item) => (
                <li key={item.term}>
                  <Lead {...item} />
                </li>
              ))}
            </ul>

            <h2>{a.faq.h2}</h2>
            <div className="article__faq">
              {a.faq.items.map(({ q, a: answer }) => (
                <div key={q} className="article__faq-item">
                  <h3>{q}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </div>

            <h2>{a.valanto.h2}</h2>
            <p>{a.valanto.text}</p>
          </article>
        </div>
      </div>
      <ClosingCta />
    </>
  )
}
