import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bangers'
import '@fontsource/comic-neue/400.css'
import '@fontsource/comic-neue/700.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
