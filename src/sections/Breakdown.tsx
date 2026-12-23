import { useState } from 'react'
import { useData } from '../data'
import { Panel, Bubble } from '../components/Comic'
import { Mascot } from '../components/Mascot'
import { BarCompare } from '../components/Charts'
import { Src } from '../components/Src'
import { Calc } from '../components/Calc'
import { num } from '../format'

function Note() {
  return (
    <p className="small-note">
      Solid stolpe = forslaget for 2027 <Src ids="iu2027" />. Stiplet omriss = regjeringens forslag for 2026
      <Src ids="iu2026" />. Endringen er i løpende kroner og er ikke justert for prisvekst. Tallene er uten
      lånetransaksjoner og petroleumsvirksomhet.
    </p>
  )
}

export function Income() {
  const { overview } = useData()
  const inc = overview.income
  const groups = [...inc.groups].sort((a, b) => b.y2027 - a.y2027)
  const big3 = inc.groups.filter((g) => ['arbeidsgiver', 'inntektsskatt', 'mva'].includes(g.id)).reduce((s, g) => s + g.y2027, 0)
  const tax = inc.groups.find((g) => g.id === 'inntektsskatt')!

  return (
    <Panel id="inntekter" kicker="Kapittel 2" title="Hvor kommer pengene fra?" tone="blue">
      <div className="split">
        <div>
          <p className="lead">
            Uten olje får staten inn <b>{num(inc.total2027, 1)} mrd. kr</b> <Src ids="iu2027" />. Tre kilder dominerer:
            arbeidsgiver- og trygdeavgift, skatt på inntekt og formue, og moms. Til sammen er det{' '}
            <Calc formula={`${num(big3, 1)} ÷ ${num(inc.total2027, 1)} mrd. kr`} sources={['iu2027']}>
              {num((big3 / inc.total2027) * 100)} %
            </Calc>{' '}
            av inntektene utenom olje.
          </p>
          <BarCompare groups={groups} color="#2f6fde" />
          <Note />
        </div>
        <aside className="side-comic">
          <Mascot mood="thinking" size={140} />
          <Bubble side="left">
            Vi kutter inntektsskatten med {num(overview.headline.incomeTaxCut.value, 1)} mrd. <Src ids="pm" />. «Den største
            lettelsen i inntektsskatten på 20 år» <Src ids="pm" />! Skatt på inntekt og formue <b>faller</b> fra{' '}
            {num(tax.y2026, 1)} til {num(tax.y2027, 1)} mrd. i forslagene <Src ids={['iu2026', 'iu2027']} />. Mellomlegget?
            Det finnes et fond til sånt.
          </Bubble>
        </aside>
      </div>
    </Panel>
  )
}

export function Spending() {
  const { overview } = useData()
  const sp = overview.spending
  const [view, setView] = useState<'bars' | 'hundred'>('hundred')
  const groups = [...sp.groups].sort((a, b) => b.y2027 - a.y2027)
  const ft = sp.groups.filter((g) => g.parent === 'Folketrygden').reduce((s, g) => s + g.y2027, 0)
  const ft26 = sp.groups.filter((g) => g.parent === 'Folketrygden').reduce((s, g) => s + g.y2026, 0)

  return (
    <Panel id="utgifter" kicker="Kapittel 3" title="Hvor går pengene?" tone="red">
      <p className="lead">
        Utgiftene utenom olje er <b>{num(sp.total2027, 1)} mrd. kr</b> <Src ids="iu2027" />. Den største posten er
        folketrygden med <b>{num(ft, 1)} mrd.</b> <Src ids="iu2027" />. Den vokser med{' '}
        <Calc formula={`${num(ft, 1)} − ${num(ft26, 1)} mrd. kr (forslag 2027 minus forslag 2026)`} sources={['iu2027', 'iu2026']}>
          {num(ft - ft26, 1)} mrd.
        </Calc>{' '}
        fra forslaget for 2026.
      </p>

      <div className="toggle-row">
        <button className={`toggle ${view === 'hundred' ? 'on' : ''}`} onClick={() => setView('hundred')}>Hvis budsjettet var en 100-lapp</button>
        <button className={`toggle ${view === 'bars' ? 'on' : ''}`} onClick={() => setView('bars')}>Alle stolpene</button>
      </div>

      {view === 'hundred' ? (
        <div className="hundred">
          <div className="hundred-note">
            {groups.map((g) => {
              const share = (g.y2027 / sp.total2027) * 100
              return (
                <div key={g.id} className={`hundred-cell c-${g.id}`} style={{ flexBasis: `${share}%` }}
                  title={`${g.name}: ${num(share, 1)} kr av 100 (${num(g.y2027, 1)} mrd.)`}>
                  <span>{share >= 3 ? g.emoji : ''}</span>
                </div>
              )
            })}
          </div>
          <ul className="hundred-legend">
            {groups.map((g) => (
              <li key={g.id}>
                <span className={`swatch c-${g.id}`} /> {g.emoji} {g.name}: <b>{num((g.y2027 / sp.total2027) * 100, 1)} kr</b>
              </li>
            ))}
          </ul>
          <p className="small-note">
            Hver andel er vår beregning: postens beløp ÷ {num(sp.total2027, 1)} mrd. kr × 100 <Src ids="iu2027" />. «Andre
            utgifter» er en restpost som Finansdepartementet ikke spesifiserer i denne tabellen <Src ids="iu2027" />. Bla
            i <a href="#poster">Gul bok-utforskeren</a> for å se alle postene.
          </p>
        </div>
      ) : (
        <>
          <BarCompare groups={groups} color="#d6332b" />
          <Note />
        </>
      )}

      <div className="fact-strip">
        <div className="fact">
          <span className="fact-emoji">🛡️</span>
          Forsvaret får {num(sp.groups.find((g) => g.id === 'forsvar')!.y2027, 1)} mrd. <Src ids="iu2027" />. Regjeringen
          anslår forsvarsutgiftene til {num(overview.headline.defenceShareOfGdp.value, 1)} % av BNP <Src ids="pm" />.
        </div>
        <div className="fact">
          <span className="fact-emoji">💸</span>
          Renter på statsgjeld øker fra {num(sp.groups.find((g) => g.id === 'renter')!.y2026, 1)} til{' '}
          {num(sp.groups.find((g) => g.id === 'renter')!.y2027, 1)} mrd. <Src ids={['iu2026', 'iu2027']} />. Ja, Norge
          har statsgjeld, selv om vi har et oljefond.
        </div>
        <div className="fact">
          <span className="fact-emoji">👵</span>
          {(() => {
            const g = (id: string) => sp.groups.find((x) => x.id === id)!.y2027
            const sum = g('forsvar') + g('samferdsel') + g('politi')
            return (
              <>
                Alderspensjonen alene ({num(g('alderspensjon'), 1)} mrd.) er større enn forsvar, samferdsel og politi til
                sammen (
                <Calc formula={`${num(g('forsvar'), 1)} + ${num(g('samferdsel'), 1)} + ${num(g('politi'), 1)} mrd. kr`} sources={['iu2027']}>
                  {num(sum, 1)} mrd.
                </Calc>
                ) <Src ids="iu2027" />.
              </>
            )
          })()}
        </div>
      </div>
    </Panel>
  )
}
