import type { ReactNode } from 'react'

export function Panel({ id, title, kicker, children, tone = 'paper' }: {
  id?: string; title: string; kicker?: string; children: ReactNode; tone?: 'paper' | 'gold' | 'blue' | 'red' | 'dark'
}) {
  return (
    <section id={id} className={`panel tone-${tone}`}>
      {kicker && <div className="kicker">{kicker}</div>}
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  )
}

export function Bubble({ children, side = 'left', shout = false }: { children: ReactNode; side?: 'left' | 'right'; shout?: boolean }) {
  return (
    <div className={`bubble bubble-${side} ${shout ? 'shout' : ''}`}>
      <span className="satire-tag" title="Oppdiktet satire, ikke et ekte sitat">Satire</span>
      {children}
    </div>
  )
}

export function Caption({ children }: { children: ReactNode }) {
  return <div className="caption">{children}</div>
}

export function Pow({ children, color = 'yellow' }: { children: ReactNode; color?: 'yellow' | 'red' | 'blue' }) {
  return <span className={`pow pow-${color}`}>{children}</span>
}
