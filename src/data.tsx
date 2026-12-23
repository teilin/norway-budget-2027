import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Data } from './types'

const FILES = ['sources', 'overview', 'history', 'future', 'lineitems', 'agreement', 'verdict'] as const

const Ctx = createContext<Data | null>(null)

/** Loads every static JSON file in public/data once and provides it to the app. */
export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    Promise.all(
      FILES.map((f) =>
        fetch(`${import.meta.env.BASE_URL}data/${f}.json`).then((r) => {
          if (!r.ok) throw new Error(`${f}.json: ${r.status}`)
          return r.json()
        }),
      ),
    )
      .then((all) => setData(Object.fromEntries(FILES.map((f, i) => [f, all[i]])) as Data))
      .catch((e) => setError(String(e)))
  }, [])
  if (error) return <div className="loading">Klarte ikke å laste data: {error}</div>
  if (!data) return <div className="loading">Onkel Støre teller oljekroner … 🪙</div>
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}

export function useData(): Data {
  const d = useContext(Ctx)
  if (!d) throw new Error('useData outside DataProvider')
  return d
}
