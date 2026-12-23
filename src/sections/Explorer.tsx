import { useMemo, useState } from 'react'
import { useData } from '../data'
import { Panel, Caption } from '../components/Comic'
import { Src } from '../components/Src'
import { Calc } from '../components/Calc'
import { kr, num, SECONDS_PER_YEAR } from '../format'
import type { LineItem } from '../types'

/** Fun posts to feature, identified by chapter/post so amounts always come from the Gul bok data. */
const PICKS: { kap: number; post: number; emoji: string; quip: string }[] = [
  { kap: 1, post: 1, emoji: '👑', quip: 'Kongens og dronningens apanasje' },
  { kap: 20, post: 1, emoji: '🏛️', quip: 'Hele Statsministerens kontor' },
  { kap: 41, post: 70, emoji: '🎉', quip: 'Tilskudd til partigruppene på Stortinget' },
  { kap: 1420, post: 72, emoji: '🐺', quip: 'Erstatning for beitedyr tatt av rovvilt' },
  { kap: 325, post: 82, emoji: '🕊️', quip: 'Nobels Fredssenter' },
  { kap: 1820, post: 77, emoji: '⚡', quip: 'Norgespris for strøm' },
  { kap: 1650, post: 89, emoji: '💸', quip: 'Renter på innenlandsk statsgjeld' },
  { kap: 1750, post: 21, emoji: '🇺🇦', quip: 'Militær støtte til Ukraina (spesielle driftsutgifter)' },
]

function duration(seconds: number): string {
  if (seconds < 60) return `${num(seconds)} sekunder`
  if (seconds < 3600) return `${num(seconds / 60)} minutter`
  if (seconds < 86400) return `${num(seconds / 3600, 1)} timer`
  return `${num(seconds / 86400, 1)} døgn`
}

export function Explorer() {
  const { lineitems, overview } = useData()
  const perSecond = (overview.headline.oilCorrectedDeficit.value * 1e9) / SECONDS_PER_YEAR
  const [q, setQ] = useState('')
  const [type, setType] = useState<'utgift' | 'inntekt' | 'alle'>('utgift')
  const [limit, setLimit] = useState(25)

  const byKey = useMemo(() => new Map(lineitems.items.map((i) => [`${i.kap}-${i.post}`, i])), [lineitems])
  const picks = PICKS.map((p) => ({ ...p, item: byKey.get(`${p.kap}-${p.post}`) })).filter((p) => p.item) as
    (typeof PICKS[number] & { item: LineItem })[]

  const filtered = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return lineitems.items.filter((i) => {
      if (type !== 'alle' && i.type !== type) return false
      const hay = `${i.dep} ${i.omr} ${i.kapNavn} ${i.postNavn} ${i.kap}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
  }, [lineitems, q, type])

  return (
    <Panel id="poster" kicker="Kapittel 7" title="Onkel Støres lupe: Alle de rare postene" tone="paper">
      <p className="lead">
        Gul bok inneholder alle {num(lineitems.count)} poster i budsjettforslaget <Src ids={lineitems.source} />.
        Her er noen godbiter. Vi har målt dem i <b>«oljesekunder»</b>: hvor lenge oljefondet må betale for å dekke posten,
        med {num(perSecond)} kr i sekundet.
      </p>
      <div className="picks">
        {picks.map((p) => (
          <div className="pick" key={`${p.kap}-${p.post}`}>
            <div className="pick-emoji">{p.emoji}</div>
            <div className="pick-name">{p.quip}</div>
            <div className="pick-amount">{kr(p.item.nok)} <Src ids={lineitems.source} /></div>
            <div className="pick-oil">
              ={' '}
              <Calc formula={`${num(p.item.nok)} kr ÷ ${num(perSecond)} kr/s (oljekorrigert underskudd fordelt på året)`} sources={['gulbok', 'iu2027']}>
                {duration(p.item.nok / perSecond)}
              </Calc>{' '}
              oljepenger
            </div>
            <div className="pick-ref">kap. {p.item.kap}, post {p.item.post}</div>
          </div>
        ))}
      </div>

      <Caption>Søk i hele budsjettet</Caption>
      <div className="search-row">
        <input
          className="search"
          placeholder="Prøv «ulv», «kongen», «Enova», «politi», «tannhelse» …"
          value={q}
          onChange={(e) => { setQ(e.target.value); setLimit(25) }}
        />
        <select className="search-select" value={type} onChange={(e) => setType(e.target.value as typeof type)}>
          <option value="utgift">Utgifter</option>
          <option value="inntekt">Inntekter</option>
          <option value="alle">Alle</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="comic-table items">
          <thead>
            <tr><th>Kap./post</th><th>Hva</th><th>Departement</th><th className="r">Beløp</th></tr>
          </thead>
          <tbody>
            {filtered.slice(0, limit).map((i) => (
              <tr key={`${i.kap}-${i.post}`}>
                <td className="mono">{i.kap}.{String(i.post).padStart(2, '0')}</td>
                <td><span className="item-name">{i.kapNavn}</span><br /><span className="muted">{i.postNavn}</span></td>
                <td className="muted">{i.dep}</td>
                <td className="r">{kr(i.nok)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="search-foot">
        Viser {num(Math.min(limit, filtered.length))} av {num(filtered.length)} poster.
        {filtered.length > limit && <button className="toggle" onClick={() => setLimit(limit + 50)}>Vis flere</button>}
      </div>
      <p className="small-note">
        Kilde: Gul bok-tallgrunnlaget (Excel) <Src ids={lineitems.source} />, hentet ut med <code>scripts/extract.py</code>.
        Merk: Gul bok inneholder også lånetransaksjoner og overføringer til og fra oljefondet. Derfor blir summen av alle
        postene høyere enn utgiftstallet som er brukt i resten av siden. Beløpene er regjeringens forslag fra oktober og
        tar ikke med endringene fra budsjettforliket.
      </p>
    </Panel>
  )
}
