import { useData } from '../data'
import { Panel, Bubble, Caption } from '../components/Comic'
import { Mascot } from '../components/Mascot'
import { LineChart } from '../components/Charts'
import { Src } from '../components/Src'
import { num } from '../format'

export function Future() {
  const { future } = useData()
  const hr = future.handlingsrom.data
  const ind = future.inndekningsbehov.data
  const max = Math.max(...hr.map((d) => Math.max(d.ltp + d.demografi + d.flerarige, d.inntekter)))
  const last = ind[ind.length - 1]

  return (
    <Panel id="fremtiden" kicker="Kapittel 6" title="Neste episode: Pengene tar slutt" tone="gold">
      <p className="lead">
        Dette er ikke spekulasjon. Det står i Finansdepartementets eget nasjonalbudsjett. Utgiftene til forsvar,
        eldrebølgen og vedtak som allerede er gjort vokser raskere enn inntektene <Src ids="nb2027" />.
      </p>

      <div className="split">
        <div>
          <Caption>Hva som blir dyrere vs. nye inntekter, akkumulert fra 2027 (mrd. 2027-kr)</Caption>
          <div className="stack-chart">
            {hr.map((d) => {
              const cost = d.ltp + d.demografi + d.flerarige
              return (
                <div className="stack-year" key={d.year}>
                  <div className="stack-bars">
                    <div className="stack-col" title={`Utgifter: ${num(cost, 1)} mrd.`}>
                      <div className="seg seg-flerarige" style={{ height: `${(d.flerarige / max) * 100}%` }}>{num(d.flerarige, 1)}</div>
                      <div className="seg seg-demografi" style={{ height: `${(d.demografi / max) * 100}%` }}>{num(d.demografi, 1)}</div>
                      <div className="seg seg-ltp" style={{ height: `${(d.ltp / max) * 100}%` }}>{num(d.ltp, 1)}</div>
                    </div>
                    <div className="stack-col">
                      <div className="seg seg-inntekter" style={{ height: `${(d.inntekter / max) * 100}%` }}>{num(d.inntekter, 1)}</div>
                    </div>
                  </div>
                  <div className="stack-label">{d.year}</div>
                  <div className={`stack-gap ${cost > d.inntekter ? 'neg' : 'pos'}`}>
                    {cost > d.inntekter ? '−' : '+'}{num(Math.abs(d.inntekter - cost), 1)}
                  </div>
                </div>
              )
            })}
          </div>
          <ul className="stack-legend">
            <li><span className="swatch seg-ltp" /> Langtidsplanen for Forsvaret</li>
            <li><span className="swatch seg-demografi" /> Demografi i sykehus og kommuner</li>
            <li><span className="swatch seg-flerarige" /> Flerårige budsjettkonsekvenser</li>
            <li><span className="swatch seg-inntekter" /> Nye inntekter</li>
          </ul>
          <p className="small-note">
            Kilde: {future.handlingsrom.figure} <Src ids={future.handlingsrom.source} />. Differansen under hvert år er vår
            beregning: inntekter minus summen av utgiftene. Finansdepartementet oppsummerer det som «et teknisk beregnet
            inndekningsbehov på 8 mrd. kroner per år i gjennomsnitt for årene 2028–2030» <Src ids="nb2027" />.
          </p>
        </div>
        <aside className="side-comic">
          <Mascot mood="worried" size={140} />
          <Bubble side="left">
            Mitt eget departement skriver at man fra slutten av 2020-tallet «ikke lenger kan ta utgangspunkt i årlige
            økninger i finanspolitisk handlingsrom» <Src ids="nb2027" />. Heldigvis er det lenge til 2029. Er det
            ikke?
          </Bubble>
        </aside>
      </div>

      <Caption>Hvor mye må kuttes eller skattlegges for å få det til å gå opp? (% av BNP for Fastlands-Norge)</Caption>
      <LineChart
        series={[{ name: 'Inndekningsbehov', color: '#d6332b', area: true, points: ind.map((d) => ({ x: d.year, y: d.value })) }]}
        ySuffix=" %"
        yMax={7}
        height={240}
        annotate={[{ x: last.year, y: last.value, text: `${num(last.value, 1)} % i ${last.year}`, color: '#d6332b' }]}
      />
      <p className="small-note">
        Kilde: {future.inndekningsbehov.figure} <Src ids="nbfig" />. Beregningen forutsetter dagens velferdsordninger og
        skattesystem <Src ids="nb2027" />. Finansdepartementet påpeker også at Nansen-programmet (85 mrd. kr til Ukraina)
        nå er forutsatt videreført i beregningen, mot 35 mrd. kr i fjor <Src ids="nb2027" />.
      </p>
    </Panel>
  )
}
