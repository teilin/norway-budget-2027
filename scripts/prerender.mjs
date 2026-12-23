// Pre-render the React app into dist/index.html so crawlers and link previews see the full content.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in dist-ssr/).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE_URL = 'https://norway-2027.devgeek.io/'
const FILES = ['sources', 'overview', 'history', 'future', 'lineitems', 'agreement', 'verdict']

const data = Object.fromEntries(
  FILES.map((f) => [f, JSON.parse(readFileSync(join(root, 'public/data', `${f}.json`), 'utf-8'))]),
)

const { render } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)
const appHtml = render(data)

// Structured data: what the page is about and which official documents it is based on.
const h = data.overview.headline
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Statsbudsjettet 2027 forklart: Onkel Støres store budsjettbok',
  description:
    `Statsbudsjettet 2027 som tegneserie: ${h.spendingExOil.value.toLocaleString('nb-NO')} mrd. kr i utgifter utenom olje, ` +
    `${h.oilCorrectedDeficit.value.toLocaleString('nb-NO')} mrd. kr fra oljefondet. Alle tall med kilde.`,
  inLanguage: 'nb-NO',
  url: SITE_URL,
  image: `${SITE_URL}og-image.png`,
  datePublished: '2026-12-23',
  dateModified: new Date().toISOString().slice(0, 10),
  genre: 'satire',
  about: [
    { '@type': 'Thing', name: 'Statsbudsjettet 2027' },
    { '@type': 'Thing', name: 'Statens pensjonsfond utland' },
    { '@type': 'Thing', name: 'Handlingsregelen' },
  ],
  isBasedOn: Object.values(data.sources).map((s) => ({
    '@type': 'CreativeWork',
    name: s.title,
    url: s.url,
    publisher: { '@type': 'Organization', name: s.publisher },
    ...(s.date ? { datePublished: s.date } : {}),
  })),
}
const ldTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`

const indexPath = join(root, 'dist/index.html')
let html = readFileSync(indexPath, 'utf-8')
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found in dist/index.html')
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
html = html.replace('</head>', `    ${ldTag}\n  </head>`)
writeFileSync(indexPath, html)
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${Math.round(appHtml.length / 1024)} kB of HTML into dist/index.html`)
