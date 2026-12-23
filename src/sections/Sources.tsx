import { useData } from '../data'
import { Panel } from '../components/Comic'

const DATA_FILES = ['overview', 'history', 'future', 'agreement', 'verdict', 'lineitems', 'sources']

export function Sources() {
  const { sources } = useData()
  return (
    <Panel id="kilder" kicker="Bakerst i bladet" title="Kilder og metode" tone="paper">
      <ol className="sources">
        {Object.entries(sources).map(([id, s]) => (
          <li key={id} id={`kilde-${id}`}>
            <a href={s.url} target="_blank" rel="noreferrer"><b>{s.title}</b></a>
            <br />
            <span className="muted">
              {s.publisher}
              {s.date && ` · ${new Date(s.date).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' })}`}
              {' · '}
              <span className={`kind kind-${s.kind}`}>{s.kind === 'presse' ? 'pressekilde' : 'primærkilde'}</span>
            </span>
          </li>
        ))}
      </ol>

      <h3 className="sub">Slik har vi jobbet</h3>
      <ul className="method">
        <li>Hovedtallene er regjeringens forslag til statsbudsjett for 2027, lagt fram 7. oktober 2026. Endringene fra budsjettforliket i desember er vist for seg i kapittel 5.</li>
        <li>Sammenligninger med 2026 bruker regjeringens <i>forslag</i> for 2026 fra oktober 2025, slik at vi sammenligner forslag med forslag. Beløpene er i løpende kroner og ikke justert for prisvekst.</li>
        <li>Tall merket med 🧮 har vi regnet ut selv fra tall med kilde. Klikk på dem for å se regnestykket.</li>
        <li>Historikk og framskrivinger er hentet direkte fra Finansdepartementets Excel-filer med <code>scripts/extract.py</code> (<code>make data</code>), uten manuell avskrift.</li>
        <li>Sitater er ordrett fra kilden. Vurderingene i «Finalen» er tydelig merket som mening.</li>
        <li>«Onkel Støre» er en satirisk karikatur av statsminister Jonas Gahr Støre, tegnet for denne siden. Alt han sier i snakkebobler (merket «satire») er oppdiktet og er <b>ikke</b> sitater. Tallene i boblene har likevel kilde. Ekte sitater står bare i sitatbokser med kildehenvisning.</li>
      </ul>
      <p className="small-note">
        Rådata:{' '}
        {DATA_FILES.map((f, i) => (
          <span key={f}>
            <a href={`${import.meta.env.BASE_URL}data/${f}.json`} target="_blank" rel="noreferrer">{f}.json</a>
            {i < DATA_FILES.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>
    </Panel>
  )
}
