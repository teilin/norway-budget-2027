import { createContext, useContext, type ReactNode } from 'react'
import type { Data } from './types'

export const DATA_FILES = ['sources', 'overview', 'history', 'future', 'lineitems', 'agreement', 'verdict'] as const

const Ctx = createContext<Data | null>(null)

/** Fetches every static JSON file in public/data (used in the browser). */
export async function loadData(): Promise<Data> {
  const all = await Promise.all(
    DATA_FILES.map(async (f) => {
      const r = await fetch(`${import.meta.env.BASE_URL}data/${f}.json`)
      if (!r.ok) throw new Error(`${f}.json: ${r.status}`)
      return r.json()
    }),
  )
  return Object.fromEntries(DATA_FILES.map((f, i) => [f, all[i]])) as Data
}

export function DataProvider({ data, children }: { data: Data; children: ReactNode }) {
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}

export function useData(): Data {
  const d = useContext(Ctx)
  if (!d) throw new Error('useData outside DataProvider')
  return d
}
