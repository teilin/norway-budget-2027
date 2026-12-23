import { renderToString } from 'react-dom/server'
import App from './App'
import type { Data } from './types'

/** Used by scripts/prerender.mjs to turn the app into static HTML at build time. */
export function render(data: Data): string {
  return renderToString(<App data={data} />)
}
