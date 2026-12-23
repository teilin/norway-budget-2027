import { useEffect, useState } from 'react'
import { useData } from '../data'
import { Panel, Bubble, Caption } from '../components/Comic'
import { Mascot } from '../components/Mascot'
import { Src } from '../components/Src'
import { Calc } from '../components/Calc'
import { num, SECONDS_PER_YEAR } from '../format'

export function OverUnder() {
  const { overview } = useData()
  const h = overview.headline
  const [withOil, setWithOil] = useState(false)

  const income = withOil ? h.totalIncome.value : h.incomeExOil.value
  const spending = withOil ? h.totalSpending.value : h.spendingExOil.value
  const diff = income - spending
  const tilt = Math.max(-14, Math.min(14, (spending - income) / 40))

  return (
    <Panel id="over-under" kicker="Kapittel 1" title="Bruker Norge mer enn vi tjener?" tone="gold">
      <p className="lead">
        Svaret avhenger av om oljen er med. Med oljeinntektene går statsbudsjettet i pluss. Uten dem er det et
        hull på over en halv billion kroner. Hullet tettes med penger fra oljefondet.
      </p>

      <div className="toggle-row">
        <button className={`toggle ${!withOil ? 'on' : ''}`} onClick={() => setWithOil(false)}>Uten oljepenger</button>
        <button className={`toggle ${withOil ? 'on' : ''}`} onClick={() => setWithOil(true)}>Med oljepenger</button>
      </div>

      <div className="scale-wrap">
        <div className="scale" style={{ transform: `rotate(${tilt}deg)` }}>
          <div className="pan pan-left">
            <div className="pan-amount">{num(income, withOil ? 0 : 1)} mrd.</div>
            <div className="pan-label">Inntekter <Src ids="iu2027" /></div>
          </div>
          <div className="beam" />
          <div className="pan pan-right">
            <div className="pan-amount">{num(spending, withOil ? 0 : 1)} mrd.</div>
            <div className="pan-label">Utgifter <Src ids="iu2027" /></div>
          </div>
        </div>
        <div className="scale-post" />
      </div>

      <div className="result-row">
        <Mascot mood={withOil ? 'smug' : 'worried'} size={130} />
        <Bubble side="left">
          {withOil ? (
            <>
              Overskudd på{' '}
              <Calc formula={`${num(h.totalIncome.value)} − ${num(h.totalSpending.value)} mrd. kr`} sources={['iu2027']}>
                {num(diff)} mrd.
              </Calc>{' '}
              Trygt og godt! At <b>{num(h.petroleumIncome.value)} mrd.</b> av det kommer fra olje og gass
              <Src ids="iu2027" /> er en detalj vi ikke trenger å dvele ved.
            </>
          ) : (
            <>
              Uten olje mangler det <b>{num(-diff, 1)} mrd.</b> <Src ids="iu2027" />. Men hvem regner uten olje? Det
              er jo ikke som om den tar slutt. Hullet tettes fra oljefondet, krone for krone.
            </>
          )}
        </Bubble>
      </div>

      <div className="explain-grid">
        <div className="explain">
          <h3>To «oljepengetall». Hvorfor?</h3>
          <p>
            <b>{num(h.oilCorrectedDeficit.value, 1)} mrd.</b> er det faktiske hullet som fylles fra fondet (oljekorrigert
            underskudd) <Src ids="iu2027" />. <b>{num(h.structuralDeficit.value, 1)} mrd.</b> er det «strukturelle» tallet,
            som er korrigert for konjunkturer. Det er dette som kalles bruken av fondsmidler og som måles mot
            handlingsregelen <Src ids={['iu2027', 'nokkeltall']} />.
          </p>
        </div>
        <div className="explain">
          <h3>Og pengene som går INN i fondet?</h3>
          <p>
            Staten får inn {num(h.petroleumIncome.value)} mrd. fra petroleum og bruker {num(h.petroleumSpending.value)} mrd.
            på det. Netto {num(h.petroleumNetCashflow.value)} mrd. går inn i oljefondet <Src ids="iu2027" />.
            Ut går {num(h.oilCorrectedDeficit.value, 1)} mrd. Fondsverdien anslås til {num(h.fundValue.value)} mrd. ved
            inngangen til 2027 <Src ids="nokkeltall" />.
          </p>
        </div>
      </div>

      <OilMeter />
    </Panel>
  )
}

/** Live counter: how much oil money has been used since the page was opened. */
function OilMeter() {
  const { overview } = useData()
  const h = overview.headline
  const perSecond = (h.oilCorrectedDeficit.value * 1e9) / SECONDS_PER_YEAR
  const perPerson = (h.structuralDeficit.value * 1e9) / h.population.value
  const fundPerPerson = (h.fundValue.value * 1e9) / h.population.value
  const [start] = useState(() => performance.now())
  const [now, setNow] = useState(start)
  useEffect(() => {
    let raf = 0
    const tick = () => { setNow(performance.now()); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  const spent = ((now - start) / 1000) * perSecond

  return (
    <div className="meter">
      <Caption>Oljepengemåleren</Caption>
      <div className="meter-big">
        <span className="meter-num">{num(spent)}</span> kr
      </div>
      <p className="meter-sub">
        er hentet fra oljefondet til statsbudsjettet <b>siden du åpnet denne siden</b>, hvis vi fordeler 2027-hullet
        jevnt over året. Det er{' '}
        <Calc formula={`${num(h.oilCorrectedDeficit.value, 1)} mrd. kr ÷ ${num(SECONDS_PER_YEAR)} sekunder i et år`} sources={['iu2027']}>
          {num(perSecond)} kr i sekundet
        </Calc>.
      </p>
      <div className="meter-grid">
        <div>
          <span className="meter-small">Fondsbruk per innbygger</span>
          <Calc formula={`${num(h.structuralDeficit.value, 1)} mrd. kr ÷ ${num(h.population.value)} innbyggere (1.1.2026)`} sources={['nokkeltall', 'ssb07459']}>
            {num(perPerson)} kr
          </Calc>
        </div>
        <div>
          <span className="meter-small">Oljefondet per innbygger</span>
          <Calc formula={`${num(h.fundValue.value)} mrd. kr ÷ ${num(h.population.value)} innbyggere`} sources={['nokkeltall', 'ssb07459']}>
            {num(fundPerPerson / 1e6, 2)} mill. kr
          </Calc>
        </div>
        <div>
          <span className="meter-small">Ukraina-støtte inkludert i fondsbruken</span>
          <b>{num(h.ukraineIncluded.value)} mrd. kr</b> <Src ids={h.ukraineIncluded.source} />
        </div>
      </div>
    </div>
  )
}
