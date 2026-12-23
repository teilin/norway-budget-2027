import { useData } from '../data'
import { Mascot } from '../components/Mascot'
import { Bubble, Pow } from '../components/Comic'
import { Src } from '../components/Src'
import { num } from '../format'

export function Hero() {
  const { overview } = useData()
  const h = overview.headline
  return (
    <header className="hero">
      <div className="hero-vault" aria-hidden>
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="falling-coin" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * 1}s` }}>🪙</span>
        ))}
      </div>
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-issue">Nr. 2027 · Fakta med kilde · Satire uten</div>
          <h1>
            <span className="h1-kicker">Statsbudsjettet 2027 forklart:</span>{' '}
            Onkel Støres <br />store <span className="gold">budsjettbok</span>
          </h1>
          <p className="hero-sub">
            Statsbudsjettet for 2027 som tegneserie, fordi 2 322 milliarder kroner er vanskelig å se for seg. Hvor
            mye bruker Norge, hvor kommer pengene fra, og er dette virkelig <em>«trygg økonomisk styring»</em>? Hvert
            tall har en kilde. Klikk på de små numrene. Sarkasmen har ingen kilde. Den er vår egen.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-label">Staten bruker (uten olje)</span>
              <span className="stat-value">{num(h.spendingExOil.value, 1)} mrd.</span>
              <Src ids={h.spendingExOil.source} />
            </div>
            <div className="stat">
              <span className="stat-label">Staten tjener (uten olje)</span>
              <span className="stat-value">{num(h.incomeExOil.value, 1)} mrd.</span>
              <Src ids={h.incomeExOil.source} />
            </div>
            <div className="stat stat-hole">
              <span className="stat-label">Hullet som fylles fra oljefondet</span>
              <span className="stat-value">{num(h.oilCorrectedDeficit.value, 1)} mrd.</span>
              <Src ids={h.oilCorrectedDeficit.source} />
            </div>
          </div>
        </div>
        <div className="hero-mascot">
          <Bubble side="left" shout>
            {num(h.structuralDeficit.value, 1)} milliarder? <br />Slapp av, det er bare 2,7 prosent!
          </Bubble>
          <Mascot mood="smug" size={240} />
          <div className="mascot-name">
            <Pow>Onkel Støre</Pow>
            <small>Satirisk tegneseriefigur. Alt i snakkeboblene er oppdiktet satire, ikke ekte sitater. Ekte sitater står i sitatbokser med kilde.</small>
          </div>
        </div>
      </div>
    </header>
  )
}
