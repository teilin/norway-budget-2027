import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bangers'
import '@fontsource/comic-neue/400.css'
import '@fontsource/comic-neue/700.css'
import './styles.css'
import App from './App'
import { loadData } from './data'

// The HTML is pre-rendered at build time (scripts/prerender.mjs), so the page is readable
// before this runs. We load the data first and only then let React take over the markup.
const root = document.getElementById('root')!
loadData()
  .then((data) =>
    createRoot(root).render(
      <StrictMode>
        <App data={data} />
      </StrictMode>,
    ),
  )
  .catch((e) => {
    console.error(e)
    if (!root.hasChildNodes()) root.innerHTML = `<div class="loading">Klarte ikke å laste data: ${String(e)}</div>`
  })
