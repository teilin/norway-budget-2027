const nf = (d: number) => new Intl.NumberFormat('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d })

/** Format a number Norwegian style: 1 234,5 */
export const num = (v: number, decimals = 0) => nf(decimals).format(v)

/** Billions (mrd. kr), keeps one decimal when the source has one */
export const mrd = (v: number) => `${num(v, Number.isInteger(v) ? 0 : 1)} mrd. kr`

/** Pretty-print NOK amounts from raw kroner */
export function kr(v: number): string {
  const a = Math.abs(v)
  if (a >= 1e9) return `${num(v / 1e9, 1)} mrd. kr`
  if (a >= 1e6) return `${num(v / 1e6, 1)} mill. kr`
  return `${num(v)} kr`
}

export const SECONDS_PER_YEAR = 365 * 24 * 60 * 60
