import { useData } from '../data'
import { Panel, Bubble, Pow } from '../components/Comic'
import { Mascot } from '../components/Mascot'
import { Src } from '../components/Src'
import { Calc } from '../components/Calc'
import { num } from '../format'

type Amount = { value: number; label: string }

export function Agreement() {
  const { agreement, overview } = useData()
  const t = agreement.totals as unknown as Record<string, Amount> & { source: string }
  const e = agreement.enovaTwist
  const h = overview.headline
  const after = h.structuralDeficit.value + t.oilSpendingChange.value / 1000

  return (
    <Panel id="forliket" kicker="Kapittel 5" title="Plot twist: Budsjettforliket" tone="dark">
      <p className="lead">
        Regjeringen har ikke flertall alene. 7. desember 2026 ble {agreement.parties.join(', ')} enige, tre kvarter før
        finansdebatten <Src ids="nrkEnige" />. Avtalen endret regjeringens forslag:
      </p>

      <div className="boom-grid">
        <div className="boom">
          <Pow color="red">+{num(t.oilSpendingChange.value)} mill.</Pow>
          <span>{t.oilSpendingChange.label} <Src ids={t.source} /></span>
        </div>
        <div className="boom">
          <Pow color="yellow">{num(t.nysaldering2026.value)} mill.</Pow>
          <span>{t.nysaldering2026.label} <Src ids={t.source} /></span>
        </div>
        <div className="boom">
          <Pow color="blue">≈ {num(t.totalSize.value / 1000)} mrd.</Pow>
          <span>{t.totalSize.label} <Src ids={[t.source, agreement.ministryConfirmation.source]} /></span>
        </div>
      </div>

      <div className="result-row">
        <Mascot mood="smug" size={130} />
        <Bubble side="left">
          Regjeringen foreslo {num(h.structuralDeficit.value, 1)} mrd. Pluss {num(t.oilSpendingChange.value / 1000, 1)} mrd. fra
          forliket blir omtrent{' '}
          <Calc
            formula={`${num(h.structuralDeficit.value, 1)} mrd. + ${num(t.oilSpendingChange.value)} mill. = ${num(after, 1)} mrd. Det er ${num((after / h.fundValue.value) * 100, 2)} % av ${num(h.fundValue.value)} mrd. Dette er en enkel sum, ikke et offisielt tall. Det offisielle tallet for vedtatt budsjett publiseres av Finansdepartementet.`}
            sources={['nokkeltall', 'apAvtale']}
          >
            {num(after, 1)} mrd.
          </Calc>{' '}
          Og det er fortsatt «2,7 prosent» <Src ids="nrk18" />. Avrunding er en fantastisk oppfinnelse.
        </Bubble>
      </div>

      <blockquote className="quote dark">
        «{agreement.ministryConfirmation.quote}»
        <cite>{agreement.ministryConfirmation.who} <Src ids={agreement.ministryConfirmation.source} /></cite>
      </blockquote>

      <h3 className="sub">Hva fikk partiene?</h3>
      <ul className="goodies">
        {agreement.highlights.map((g) => (
          <li key={g.text}><span aria-hidden>{g.emoji}</span> {g.text} <Src ids={g.source} /></li>
        ))}
      </ul>

      <div className="twist">
        <h3 className="sub">🔁 Enova-karusellen</h3>
        <div className="twist-steps">
          <div className="twist-step">
            <b>Oktober:</b> {e.proposalCut.text} <Src ids={e.proposalCut.source} />
          </div>
          <div className="twist-arrow">➜</div>
          <div className="twist-step">
            <b>Desember:</b> {e.agreementAdd.text} <Src ids={e.agreementAdd.source} />
          </div>
        </div>
      </div>
    </Panel>
  )
}
