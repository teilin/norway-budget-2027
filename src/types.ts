export type Source = { title: string; publisher: string; date: string | null; url: string; kind: string }
export type Sources = Record<string, Source>
export type Fact = { value: number; source: string; label: string; unit?: string }

export type Group = { id: string; name: string; parent?: string; y2027: number; y2026: number; emoji: string }

export type Overview = {
  headline: Record<string, Fact>
  fiscalHistory: {
    _source: string
    years: number[]
    withdrawalPct: number[]
    structuralDeficitFixed2027: number[]
    structuralDeficitNominal: number[]
    budgetIndicator: number[]
    realSpendingGrowth: number[]
  }
  income: { source2027: string; source2026: string; groups: Group[]; total2027: number; total2026: number }
  spending: { source2027: string; source2026: string; groups: Group[]; total2027: number; total2026: number }
  oilCorrected2026: Fact
}

type Series<T> = { source: string; figure: string; unit: string; data: T[] }
export type History = {
  sobuShareOfGdp: Series<{ year: number; value: number }>
  withdrawalPct: Series<{ year: number; value: number; expectedReturn: number; estimate: boolean }>
  fundShareOfSpending: Series<{ year: number; value: number }>
  ukraine: Series<{ year: number; other: number; ukraine: number }>
}
export type Future = {
  handlingsrom: Series<{ year: number; ltp: number; demografi: number; flerarige: number; inntekter: number }>
  inndekningsbehov: Series<{ year: number; value: number }>
}

export type LineItem = {
  dep: string; omr: string; kap: number; post: number; kapNavn: string; postNavn: string
  type: 'utgift' | 'inntekt'; nok: number
}
export type LineItems = { source: string; count: number; items: LineItem[] }

export type Agreement = {
  parties: string[]
  agreedDate: string
  totals: { source: string } & Record<string, { value: number; label: string } | string>
  ministryConfirmation: { source: string; quote: string; who: string }
  highlights: { text: string; source: string; emoji: string }[]
  enovaTwist: Record<string, { value: number; unit: string; source: string; text: string }>
}

export type Rating = 'trygg' | 'tja' | 'utrygg'
export type Verdict = {
  motto: { text: string; claims: { quote: string; who: string; source: string }[] }
  checks: { id: string; title: string; rating: Rating; finding: string; quote?: string; quoteWho?: string; sources: string[] }[]
  opinion: { label: string; headline: string; paragraphs: string[] }
}

export type Data = {
  sources: Sources; overview: Overview; history: History; future: Future
  lineitems: LineItems; agreement: Agreement; verdict: Verdict
}
