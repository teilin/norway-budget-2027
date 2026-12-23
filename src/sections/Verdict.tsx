import { useData } from '../data'
import { Panel, Bubble } from '../components/Comic'
import { Mascot } from '../components/Mascot'
import { Src } from '../components/Src'
import type { Rating } from '../types'

const BADGE: Record<Rating, { label: string; emoji: string }> = {
  trygg: { label: 'Trygt', emoji: '✅' },
  tja: { label: 'Tja …', emoji: '🤔' },
  utrygg: { label: 'Utrygt', emoji: '⚠️' },
}

export function Verdict() {
  const { verdict } = useData()
  const counts = verdict.checks.reduce<Record<Rating, number>>((a, c) => ({ ...a, [c.rating]: a[c.rating] + 1 }), { trygg: 0, tja: 0, utrygg: 0 })

  return (
    <Panel id="dommen" kicker="Finalen" title={`«${verdict.motto.text}»?`} tone="blue">
      <div className="claims">
        {verdict.motto.claims.map((c) => (
          <blockquote className="quote claim" key={c.quote}>
            «{c.quote}»
            <cite>{c.who} <Src ids={c.source} /></cite>
          </blockquote>
        ))}
      </div>

      <h3 className="sub">Faktasjekk-kortet</h3>
      <div className="score-summary">
        {(Object.keys(BADGE) as Rating[]).map((r) => (
          <span key={r} className={`score-pill r-${r}`}>{BADGE[r].emoji} {BADGE[r].label}: {counts[r]}</span>
        ))}
      </div>
      <div className="checks">
        {verdict.checks.map((c) => (
          <article className={`check r-${c.rating}`} key={c.id}>
            <div className="check-head">
              <span className="check-badge">{BADGE[c.rating].emoji} {BADGE[c.rating].label}</span>
              <h4>{c.title}</h4>
            </div>
            <p>{c.finding} <Src ids={c.sources} /></p>
            {c.quote && (
              <blockquote className="quote small">
                «{c.quote}»<cite>{c.quoteWho}</cite>
              </blockquote>
            )}
          </article>
        ))}
      </div>
      <p className="small-note">
        Vurderingene «trygt», «tja» og «utrygt» er vår egen merking av fakta fra kildene. Selve fakta og sitater er
        hentet ordrett fra kildene det lenkes til.
      </p>

      <div className="opinion">
        <div className="opinion-label">💬 {verdict.opinion.label}</div>
        <div className="opinion-body">
          <Mascot mood="thinking" size={150} />
          <div>
            <h3 className="opinion-headline">{verdict.opinion.headline}</h3>
            {verdict.opinion.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <Bubble side="right">Trygt, trygt, trygt. Hvis vi sier det mange nok ganger, blir det kanskje en buffer av det.</Bubble>
      </div>
    </Panel>
  )
}
