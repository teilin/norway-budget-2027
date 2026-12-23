import { useData } from '../data'

/** Numbered citation badge(s). Each number links to the source list at the bottom of the page. */
export function Src({ ids }: { ids: string | string[] }) {
  const { sources } = useData()
  const keys = Object.keys(sources)
  const list = Array.isArray(ids) ? ids : [ids]
  return (
    <span className="src-group">
      {list.map((id) => {
        const s = sources[id]
        if (!s) {
          console.error(`Unknown source id: ${id}`)
          return null
        }
        return (
          <a key={id} className="src" href={`#kilde-${id}`} title={`${s.publisher}: ${s.title}`}>
            <span className="sr-only">Kilde </span>
            {keys.indexOf(id) + 1}
          </a>
        )
      })}
    </span>
  )
}
