import { useState, type ReactNode } from 'react'
import { Src } from './Src'

/**
 * A number we calculated ourselves from sourced inputs.
 * Click it to see the formula and the sources of every input.
 */
export function Calc({ children, formula, sources }: { children: ReactNode; formula: string; sources: string[] }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="calc">
      <button className="calc-value" onClick={() => setOpen(!open)} title={`Vår beregning: ${formula}`}>
        {children}
        <span className="calc-icon" aria-hidden>🧮</span>
      </button>
      {open && (
        <span className="calc-pop" role="note">
          <b>Vår beregning:</b> {formula} <Src ids={sources} />
        </span>
      )}
    </span>
  )
}
