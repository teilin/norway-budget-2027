// Generates public/og-image.png (1200x630), the preview image for social media links.
// Uses the mascot SVG from the pre-rendered dist/index.html, so run `make build` first.
// Needs a local Chromium/Chrome (set CHROME=/path/to/chrome to override).
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = readFileSync(join(root, 'dist/index.html'), 'utf-8')
const svg = dist.match(/<svg class="olje[^"]*mood-smug"[\s\S]*?<\/svg>/)?.[0]
if (!svg) throw new Error('mascot SVG not found in dist/index.html, run `make build` first')
const h = JSON.parse(readFileSync(join(root, 'public/data/overview.json'), 'utf-8')).headline
const nb = (v) => v.toLocaleString('nb-NO')
const font = (pkg, file) => pathToFileURL(join(root, 'node_modules/@fontsource', pkg, 'files', file)).href

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Bangers; src: url(${font('bangers', 'bangers-latin-400-normal.woff2')}); }
@font-face { font-family: 'Comic Neue'; font-weight: 700; src: url(${font('comic-neue', 'comic-neue-latin-700-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: 'Comic Neue', sans-serif; color: #fff;
  background: linear-gradient(180deg, #2b3a67, #1b2547); border: 14px solid #f5c518; display: flex; align-items: center; padding: 0 56px; gap: 30px; }
.text { flex: 1; }
.tag { display: inline-block; background: #d6332b; border: 4px solid #000; font-family: Bangers; font-size: 30px; padding: 2px 16px; transform: rotate(-2deg); }
h1 { font-family: Bangers; font-weight: 400; font-size: 96px; line-height: .95; margin: 18px 0 22px; letter-spacing: 1px;
  text-shadow: 5px 5px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000; }
h1 span { color: #f5c518; }
.stats { display: flex; gap: 16px; }
.stat { background: #fff; color: #1a1a1a; border: 4px solid #000; box-shadow: 6px 6px 0 #000; padding: 10px 16px; }
.stat.gold { background: #f5c518; }
.stat b { display: block; font-family: Bangers; font-weight: 400; font-size: 44px; line-height: 1; }
.stat small { font-size: 19px; }
.foot { margin-top: 24px; font-size: 24px; color: #f5c518; }
.mascot svg { width: 330px; height: 396px; }
</style></head><body>
<div class="text">
  <div class="tag">Statsbudsjettet 2027 · Fakta med kilde</div>
  <h1>Onkel Støres<br>store <span>budsjettbok</span></h1>
  <div class="stats">
    <div class="stat gold"><b>${nb(h.oilCorrectedDeficit.value)} mrd.</b><small>fra oljefondet</small></div>
    <div class="stat"><b>${nb(h.fundShareOfSpending.value)} %</b><small>av utgiftene er oljepenger</small></div>
  </div>
  <div class="foot">Er dette «trygg økonomisk styring»? · norway-2027.devgeek.io</div>
</div>
<div class="mascot">${svg.replace(/width="\d+" height="[\d.]+"/, '')}</div>
</body></html>`

const dir = mkdtempSync(join(tmpdir(), 'og-'))
writeFileSync(join(dir, 'og.html'), html)
const out = join(root, 'public/og-image.png')
execFileSync(process.env.CHROME || 'chromium', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630',
  `--screenshot=${out}`, pathToFileURL(join(dir, 'og.html')).href,
], { stdio: 'ignore' })
console.log(`wrote ${out}`)
