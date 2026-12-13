import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Die Seiten werden mit `--dirStyle nested` vorgerendert: /kontakt liegt als
// dist/kontakt/index.html. Nginx auf Ploi (Staging und Live) leitet /kontakt
// per 301 auf /kontakt/ um und liefert dann genau diese Datei. `vite preview`
// kennt diese Regel nicht und fällt bei /kontakt auf das Home-HTML zurück –
// React hydriert dann die Kontaktseite gegen fremdes Markup (Fehler #418/#423
// in der Konsole). Dieses Plugin bildet die Nginx-Umleitung in der lokalen
// Vorschau nach, damit sie sich wie die produktive Auslieferung verhält.
function previewNestedRoutes() {
  return {
    name: 'valanto:preview-nested-routes',
    configurePreviewServer(server) {
      const outDir = resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        const { pathname } = url
        const hasExtension = /\.[a-z0-9]+$/i.test(pathname)
        if (pathname.endsWith('/') || hasExtension) return next()
        if (!existsSync(resolve(outDir, `.${pathname}`, 'index.html'))) return next()
        res.statusCode = 301
        res.setHeader('Location', `${pathname}/${url.search}`)
        res.end()
      })
    },
  }
}

/* Sitemap-lastmod automatisch (SEO 12/2026): Beim Build setzt dieses Plugin
   in dist/sitemap.xml je <loc> das Datum des letzten Git-Commits, der eine
   der unten genannten Quelldateien der Seite geändert hat. Die Seitentexte
   liegen grösstenteils in src/locales/de.json – eine Änderung dort zählt
   darum für jede Seite, die daraus liest (lieber einmal zu früh als ein
   veraltetes Datum). Ohne Git (oder für eine fehlende Zuordnung) bleibt das
   Datum aus public/sitemap.xml stehen. Neue Route: hier und in
   public/sitemap.xml eintragen. */
const LOCALES = ['src/locales/de.json']
const SITEMAP_SOURCES = {
  '/': ['src/pages/Home.jsx', 'src/structuredData.js', 'src/assets/screenshots', ...LOCALES],
  '/software-immobilienbewertung/': [
    'src/pages/SoftwareImmobilienbewertung.jsx',
    'src/structuredData.js',
    ...LOCALES,
  ],
  '/ueber-uns/': ['src/pages/UeberUns.jsx', ...LOCALES],
  '/wissen/': ['src/pages/Wissen.jsx', 'src/content/altersentwertung.js', ...LOCALES],
  '/wissen/altersentwertung-nach-bauteilen/': [
    'src/pages/WissenArtikel.jsx',
    'src/content/altersentwertung.js',
  ],
  '/kontakt/': ['src/pages/Kontakt.jsx', ...LOCALES],
  '/impressum/': ['src/pages/Impressum.jsx'],
  '/datenschutz/': ['src/pages/Datenschutz.jsx'],
}

function gitLastModified(files) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null
  } catch {
    return null
  }
}

function sitemapLastmod() {
  let outDir
  let isSsr = false
  return {
    name: 'valanto:sitemap-lastmod',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      isSsr = Boolean(config.build.ssr)
    },
    closeBundle() {
      if (isSsr) return
      const file = resolve(outDir, 'sitemap.xml')
      if (!existsSync(file)) return
      const xml = readFileSync(file, 'utf8').replace(
        /<loc>https:\/\/valanto\.ch(\/[^<]*)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g,
        (match, path, space) => {
          const sources = SITEMAP_SOURCES[path]
          const date = sources && gitLastModified(sources)
          return date ? `<loc>https://valanto.ch${path}</loc>${space}<lastmod>${date}</lastmod>` : match
        },
      )
      writeFileSync(file, xml)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), previewNestedRoutes(), sitemapLastmod()],
})
