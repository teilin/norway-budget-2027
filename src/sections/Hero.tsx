import { useData } from '../data'
import { OnkelOlje } from '../components/OnkelOlje'
import { Bubble, Pow } from '../components/Comic'
import { Src } from '../components/Src'
import { num } from '../format'

export function Hero() {
  const { overview } = useData()
  const h = overview.headline
  return (
    <header className="hero">
      <div className="hero-vault" aria-hidden>
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className="falling-coin" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.7}s` }}>🪙</span>
        ))}
      </div>
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-issue">Nr. 2027 · Kun fakta · Pris: 608,4 mrd. kr</div>
          <h1>
            Onkel Oljes<br />store <span className="gold">budsjettbok</span>
          </h1>
          <p className="hero-sub">
            Statsbudsjettet for 2027 som tegneserie. Hvor mye bruker Norge, hvor kommer pengene fra, og er dette
            virkelig <em>«trygg økonomisk styring»</em>? Hvert tall har en kilde. Klikk på de små numrene.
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
            {num(h.structuralDeficit.value, 1)} MILLIARDER?! <br />Fra MITT fond?!
          </Bubble>
          <OnkelOlje mood="shocked" size={240} />
          <div className="mascot-name">
            <Pow>Onkel Olje</Pow>
            <small>vokter av oljefondet (tegneseriefigur, ikke en ekte person)</small>
          </div>
        </div>
      </div>
    </header>
  )
}
