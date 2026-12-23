import { useState } from 'react'
import { num } from '../format'
import type { Group } from '../types'

/** Horizontal comic bars: 2027 (solid) with 2026 shown as a dashed ghost outline. */
export function BarCompare({ groups, color, unit = 'mrd.' }: { groups: Group[]; color: string; unit?: string }) {
  const max = Math.max(...groups.map((g) => Math.max(g.y2027, g.y2026)))
  return (
    <div className="bars">
      {groups.map((g) => {
        const change = ((g.y2027 - g.y2026) / g.y2026) * 100
        return (
          <div className="bar-row" key={g.id}>
            <div className="bar-label">
              <span className="bar-emoji" aria-hidden>{g.emoji}</span> {g.name}
            </div>
            <div className="bar-track">
              <div className="bar-ghost" style={{ width: `${(g.y2026 / max) * 100}%` }} />
              <div className="bar-fill" style={{ width: `${(g.y2027 / max) * 100}%`, background: color }} />
            </div>
            <div className="bar-value">
              <span className="bar-num">{num(g.y2027, 1)}</span> {unit}
              <span className={`bar-change ${change >= 0 ? 'up' : 'down'}`}>
                {change >= 0 ? '▲' : '▼'} {num(Math.abs(change), 1)} %
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

type Pt = { x: number; y: number }
type LineSeries = { name: string; color: string; points: Pt[]; dashed?: boolean; step?: boolean; area?: boolean }

/** Small dependency-free SVG line chart with hover readout. */
export function LineChart({ series, yMax, ySuffix = '', height = 280, annotate = [] }: {
  series: LineSeries[]; yMax?: number; ySuffix?: string; height?: number
  annotate?: { x: number; y: number; text: string; color?: string }[]
}) {
  const W = 720, H = height, L = 44, R = 16, T = 16, B = 30
  const xs = series.flatMap((s) => s.points.map((p) => p.x))
  const x0 = Math.min(...xs), x1 = Math.max(...xs)
  const ymax = yMax ?? Math.ceil(Math.max(...series.flatMap((s) => s.points.map((p) => p.y))) * 1.1)
  const sx = (x: number) => L + ((x - x0) / (x1 - x0)) * (W - L - R)
  const sy = (y: number) => T + (1 - y / ymax) * (H - T - B)
  const [hover, setHover] = useState<number | null>(null)
  const ticks = Array.from({ length: 5 }, (_, i) => (ymax / 4) * i)
  const xticks = xs.filter((x, i, a) => a.indexOf(x) === i && (x % 5 === 0 || x === x1))

  const path = (s: LineSeries) =>
    s.points
      .map((p, i) => {
        if (i === 0) return `M${sx(p.x)},${sy(p.y)}`
        if (s.step) return `H${sx(p.x)}V${sy(p.y)}`
        return `L${sx(p.x)},${sy(p.y)}`
      })
      .join('')

  return (
    <div className="chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
          const x = x0 + (((e.clientX - r.left) / r.width) * W - L) / (W - L - R) * (x1 - x0)
          setHover(Math.max(x0, Math.min(x1, Math.round(x))))
        }}
        onMouseLeave={() => setHover(null)}
        role="img"
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} className="grid" />
            <text x={L - 6} y={sy(t) + 4} textAnchor="end" className="axis">{num(t, t % 1 ? 1 : 0)}{ySuffix}</text>
          </g>
        ))}
        {xticks.map((x) => (
          <text key={x} x={sx(x)} y={H - 8} textAnchor="middle" className="axis">{x}</text>
        ))}
        {series.filter((s) => s.area).map((s) => (
          <path key={s.name + 'a'} d={`${path(s)}V${sy(0)}H${sx(s.points[0].x)}Z`} fill={s.color} opacity="0.25" />
        ))}
        {series.map((s) => (
          <path key={s.name} d={path(s)} fill="none" stroke={s.color} strokeWidth={s.dashed ? 3 : 5}
            strokeDasharray={s.dashed ? '8 6' : undefined} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {annotate.map((a) => (
          <g key={a.text}>
            <circle cx={sx(a.x)} cy={sy(a.y)} r="7" fill="#fff" stroke={a.color ?? '#1a1a1a'} strokeWidth="4" />
            <text x={sx(a.x) - 10} y={sy(a.y) - 14} textAnchor="end" className="annot">{a.text}</text>
          </g>
        ))}
        {hover !== null && (
          <g>
            <line x1={sx(hover)} x2={sx(hover)} y1={T} y2={H - B} className="hover-line" />
            {series.map((s) => {
              const p = s.points.find((q) => q.x === hover)
              return p ? <circle key={s.name} cx={sx(p.x)} cy={sy(p.y)} r="5" fill={s.color} stroke="#1a1a1a" strokeWidth="2" /> : null
            })}
          </g>
        )}
      </svg>
      <div className="chart-readout">
        {hover !== null ? (
          <>
            <b>{hover}:</b>{' '}
            {series.map((s) => {
              const p = s.points.find((q) => q.x === hover)
              return p ? <span key={s.name} style={{ color: s.color }}>■ {s.name}: {num(p.y, 1)}{ySuffix} </span> : null
            })}
          </>
        ) : (
          <span className="legend">
            {series.map((s) => <span key={s.name} style={{ color: s.color }}>{s.dashed ? '┅' : '■'} {s.name} </span>)}
            <i> (hold musen over grafen)</i>
          </span>
        )}
      </div>
    </div>
  )
}
