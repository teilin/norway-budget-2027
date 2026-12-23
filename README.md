# Onkel Støres store budsjettbok 2027

A cartoon-style static site (Vite + React + TypeScript) that explains Norway's state budget for 2027:
income, spending, the oil fund, the December budget agreement, and whether it deserves the motto
"Trygg økonomisk styring". Every number links to its source.

## Run it

    make install   # npm install
    make dev       # http://localhost:5173
    make build     # static site in dist/ (works from any folder or static host)
    make preview   # serve dist/ on http://localhost:4173

## Data

All data is static JSON in `public/data/`:

| File | Content | How it is made |
|---|---|---|
| `sources.json` | Every source (title, publisher, date, URL) | by hand |
| `overview.json` | Headline numbers, Table 1 for 2027 and 2026 | copied from regjeringen.no |
| `agreement.json` | Budget agreement Ap/Sp/SV/R/MDG | from the agreement PDF and NRK |
| `verdict.json` | Fact checks, quotes and the clearly marked opinion | by hand, from sources |
| `history.json`, `future.json` | Nasjonalbudsjettet 2027, figure data | `make data` |
| `lineitems.json` | All 1 595 Gul bok posts | `make data` |

`make data-download` fetches the official Excel files again, and `make data` regenerates the
generated JSON (needs `uv`).

Every fact in the JSON carries a `source` id from `sources.json`. Numbers we calculated ourselves are
shown with a 🧮 and display their formula when clicked.

"Onkel Støre" is a satirical caricature of prime minister Jonas Gahr Støre (original drawing). Everything in his
speech bubbles is invented satire and is tagged "SATIRE" on the page. Real quotes appear only in quote
boxes with a source.

## SEO

- `make build` pre-renders the whole page into `dist/index.html` (`src/entry-server.tsx` +
  `scripts/prerender.mjs`), so search engines and link previews see all content without JavaScript.
  It also injects JSON-LD (`Article`) that lists every source in `sources.json`.
- Title, description, canonical URL, Open Graph and Twitter tags are in `index.html`.
- `public/robots.txt` and `public/sitemap.xml` point crawlers to the site.
- `public/og-image.png` is the 1200×630 share image. Regenerate it with `make og-image` when the
  headline numbers or the mascot change.

The site URL `https://norway-2027.devgeek.io/` is hard-coded in `index.html`, `public/robots.txt`,
`public/sitemap.xml` and `scripts/prerender.mjs`.

## Hosting (GitHub Pages)

The site is deployed by `.github/workflows/deploy.yml` on every push to `main`, and is served at
https://norway-2027.devgeek.io (also https://teilin.github.io/norway-budget-2027/).

One-time setup:

1. GitHub repo → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Pages → **Custom domain**: `norway-2027.devgeek.io`. With an Actions deploy, GitHub ignores
   `public/CNAME`, so the domain must be set here. The file is kept only as documentation.
3. DNS for `devgeek.io` (Cloudflare): `CNAME` record `norway-2027` → `teilin.github.io`, set to
   **DNS only** (grey cloud) so GitHub can verify the domain and issue the HTTPS certificate.
4. Once the certificate is ready, tick **Enforce HTTPS** under Settings → Pages.
