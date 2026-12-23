import { DataProvider } from './data'
import type { Data } from './types'
import { Hero } from './sections/Hero'
import { OverUnder } from './sections/OverUnder'
import { Income, Spending } from './sections/Breakdown'
import { OilAddiction } from './sections/OilAddiction'
import { Agreement } from './sections/Agreement'
import { Future } from './sections/Future'
import { Explorer } from './sections/Explorer'
import { Verdict } from './sections/Verdict'
import { Sources } from './sections/Sources'

const NAV = [
  ['over-under', 'Pluss/minus'],
  ['inntekter', 'Inntekter'],
  ['utgifter', 'Utgifter'],
  ['oljeavhengighet', 'Oljeavhengighet'],
  ['forliket', 'Forliket'],
  ['fremtiden', 'Fremtiden'],
  ['poster', 'Alle poster'],
  ['dommen', 'Dommen'],
  ['kilder', 'Kilder'],
]

export default function App({ data }: { data: Data }) {
  return (
    <DataProvider data={data}>
      <nav className="topnav">
        <a href="#" className="brand">🪙 Budsjettboka 2027</a>
        <div className="navlinks">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>
      <Hero />
      <main>
        <OverUnder />
        <Income />
        <Spending />
        <OilAddiction />
        <Agreement />
        <Future />
        <Explorer />
        <Verdict />
        <Sources />
      </main>
      <footer className="footer">
        Laget med tall fra Finansdepartementet, SSB, Arbeiderpartiet og NRK. Uavhengig hobbyprosjekt, ikke tilknyttet
        noe parti eller departement.
      </footer>
    </DataProvider>
  )
}
