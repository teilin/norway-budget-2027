import { useData } from '../data'
import { Panel, Bubble, Caption } from '../components/Comic'
import { OnkelOlje } from '../components/OnkelOlje'
import { LineChart } from '../components/Charts'
import { Src } from '../components/Src'
import { num } from '../format'

export function OilAddiction() {
  const { history, overview } = useData()
  const share = history.fundShareOfSpending.data
  const gdp = history.sobuShareOfGdp.data
  const w = history.withdrawalPct.data
  const first = share[0], last = share[share.length - 1]
  const fh = overview.fiscalHistory

  return (
    <Panel id="oljeavhengighet" kicker="Kapittel 4" title="Hvor avhengige er vi av oljepengene?" tone="paper">
      <div className="split">
        <div>
          <Caption>Andel av statsbudsjettets utgifter som betales med oljefondspenger (%)</Caption>
          <LineChart
            series={[{ name: 'Andel av utgiftene', color: '#d6332b', area: true, points: share.map((d) => ({ x: d.year, y: d.value })) }]}
            ySuffix=" %"
            yMax={30}
            annotate={[
              { x: first.year, y: first.value, text: '' },
              { x: last.year, y: last.value, text: `${num(last.value, 1)} %`, color: '#d6332b' },
            ]}
          />
          <p className="small-note">
            Kilde: {history.fundShareOfSpending.figure} i Nasjonalbudsjettet 2027 <Src ids={history.fundShareOfSpending.source} />.
            Tallet for 2027 er et anslag.
          </p>
        </div>
        <aside className="side-comic">
          <OnkelOlje mood="worried" size={140} />
          <Bubble side="left">
            I {first.year} betalte fondet {num(first.value, 1)} % av utgiftene. I {last.year} er det {num(last.value, 1)} %.
            Det er mer enn hver fjerde krone! <Src ids={['nbfig', 'nb2027']} />
          </Bubble>
        </aside>
      </div>

      <blockquote className="quote">
        «Fondsmidlene har bidratt til et styrket offentlig tjenestetilbud. Samtidig har de gjort velferdsstaten mer sårbar
        for fall i finansmarkedene og svingninger i kronekursen.»
        <cite>Finansdepartementet, Nasjonalbudsjettet 2027, kap. 3.1 <Src ids="nb2027" /></cite>
      </blockquote>

      <div className="split even">
        <div>
          <Caption>Uttak fra fondet i prosent av fondsverdien vs. forventet realavkastning</Caption>
          <LineChart
            series={[
              { name: 'Uttak (% av fondet)', color: '#1a1a1a', points: w.map((d) => ({ x: d.year, y: d.value })) },
              { name: 'Forventet realavkastning', color: '#2a9d4b', dashed: true, step: true, points: w.map((d) => ({ x: d.year, y: d.expectedReturn })) },
            ]}
            ySuffix=" %"
            yMax={6}
            height={240}
          />
          <p className="small-note">
            Kilde: {history.withdrawalPct.figure} <Src ids="nbfig" />. Forventet realavkastning ble satt ned fra 4 til 3 % fra
            2018. Prosenten har holdt seg nokså stabil fordi fondet har vokst. Det er kronebeløpet som har eksplodert.
          </p>
        </div>
        <div>
          <Caption>Fondsbruk i prosent av trend-BNP for Fastlands-Norge</Caption>
          <LineChart
            series={[{ name: 'Fondsbruk (% av trend-BNP)', color: '#f0a500', area: true, points: gdp.map((d) => ({ x: d.year, y: d.value })) }]}
            ySuffix=" %"
            yMax={14}
            height={240}
          />
          <p className="small-note">
            Kilde: {history.sobuShareOfGdp.figure} <Src ids="nbfig" />. Fra {num(gdp[0].value, 1)} % i {gdp[0].year} til{' '}
            {num(gdp[gdp.length - 1].value, 1)} % i {gdp[gdp.length - 1].year}.
          </p>
        </div>
      </div>

      <Caption>Strammere enn før? Regjeringens egne nøkkeltall</Caption>
      <div className="table-wrap">
        <table className="comic-table">
          <thead>
            <tr><th></th>{fh.years.map((y) => <th key={y}>{y}</th>)}</tr>
          </thead>
          <tbody>
            <tr><td>Uttak fra SPU, %</td>{fh.withdrawalPct.map((v, i) => <td key={i}>{num(v, 1)}</td>)}</tr>
            <tr><td>Fondsbruk, mrd. løpende kr</td>{fh.structuralDeficitNominal.map((v, i) => <td key={i}>{num(v, 1)}</td>)}</tr>
            <tr><td>Fondsbruk, mrd. faste 2027-kr</td>{fh.structuralDeficitFixed2027.map((v, i) => <td key={i}>{num(v, 1)}</td>)}</tr>
            <tr><td>Budsjettindikator</td>{fh.budgetIndicator.map((v, i) => <td key={i}>{num(v, 1)}</td>)}</tr>
            <tr><td>Reell, underliggende utgiftsvekst, %</td>{fh.realSpendingGrowth.map((v, i) => <td key={i}>{num(v, 1)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="small-note">
        Kilde: Nøkkeltall i nasjonalbudsjettet 2027 <Src ids={fh._source} />. Tallene for 2026 er anslag på regnskap. Et
        positivt tall på budsjettindikatoren kan tyde på at budsjettet virker ekspansivt <Src ids={fh._source} />.
      </p>
    </Panel>
  )
}
