// Schematics drawn for the case studies. These are diagrams, not screenshots:
// they show the shape of a problem (a plan, a pipeline, a reconciliation, an
// asset hierarchy) and deliberately carry no invented measurements.

import type { ReactNode } from 'react'

import type { VisualKey } from '../data/site'

const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"
const accent = 'var(--color-accent)'
const signal = 'var(--color-signal)'
const line = 'var(--color-line-strong)'
const faint = 'var(--color-faint)'
const muted = 'var(--color-muted)'
const surface = 'var(--color-surface-2)'

const vb = '0 0 640 400'

function Frame({ children, id }: { children: ReactNode; id: string }) {
  return (
    <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full">
      <defs>
        <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="var(--color-line)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="var(--color-surface)" />
      <rect width="640" height="400" fill={`url(#grid-${id})`} opacity="0.6" />
      {children}
    </svg>
  )
}

function Node({
  x,
  y,
  w,
  h,
  title,
  note,
  tone = 'plain',
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  note?: string
  tone?: 'plain' | 'hot' | 'ok'
}) {
  const stroke = tone === 'hot' ? accent : tone === 'ok' ? signal : line
  const fill = tone === 'hot' ? 'color-mix(in oklab, var(--color-accent) 12%, transparent)' : surface
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={stroke} strokeWidth="1" />
      <text x={x + 14} y={y + (note ? 22 : h / 2 + 4)} fill="var(--color-fg)" fontFamily={MONO} fontSize="11.5">
        {title}
      </text>
      {note && (
        <text x={x + 14} y={y + 38} fill={muted} fontFamily={MONO} fontSize="9.5" letterSpacing="0.5">
          {note}
        </text>
      )}
    </g>
  )
}

function Arrow({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g stroke={faint} strokeWidth="1" fill="none">
      <line x1={x} y1={y1} x2={x} y2={y2 - 5} />
      <path d={`M${x - 3.5} ${y2 - 6}L${x} ${y2 - 1}L${x + 3.5} ${y2 - 6}`} />
    </g>
  )
}

function Caption({ text }: { text: string }) {
  return (
    <text x="70" y="52" fill={muted} fontFamily={MONO} fontSize="9.5" letterSpacing="2">
      {text}
    </text>
  )
}

// A plan read as a stack of relative costs: one scan doing the damage.
function Plan() {
  const rows = [
    { label: 'Aggregate — group by consumer', cost: 1, tone: 'plain' as const },
    { label: 'Hash Join — master data', cost: 0.78, tone: 'plain' as const },
    { label: 'Seq Scan — meter readings', cost: 0.96, tone: 'hot' as const },
    { label: 'Index Scan — meter master', cost: 0.16, tone: 'ok' as const },
  ]
  return (
    <Frame id="plan">
      <Caption text="EXPLAIN (ANALYZE, BUFFERS)" />
      {rows.map((row, i) => {
        const y = 92 + i * 62
        return (
          <g key={row.label}>
            <text x="70" y={y} fill={faint} fontFamily={MONO} fontSize="9">
              {`0${i + 1}`}
            </text>
            <text x="96" y={y} fill="var(--color-fg)" fontFamily={MONO} fontSize="11">
              {row.label}
            </text>
            <rect x="96" y={y + 10} width="470" height="8" rx="2" fill="var(--color-line)" />
            <rect
              x="96"
              y={y + 10}
              width={470 * row.cost}
              height="8"
              rx="2"
              fill={row.tone === 'hot' ? accent : row.tone === 'ok' ? signal : muted}
              opacity={row.tone === 'plain' ? 0.45 : 0.9}
            />
          </g>
        )
      })}
      <path d="M96 300 H 560" stroke={faint} strokeDasharray="3 4" strokeWidth="1" opacity="0.5" />
      <g>
        <path d="M566 268 L 590 268 L 590 288" fill="none" stroke={accent} strokeWidth="1" />
        <text x="470" y="330" fill={accent} fontFamily={MONO} fontSize="9" letterSpacing="1.6">
          REWRITE TARGET
        </text>
      </g>
      <text x="70" y="372" fill={faint} fontFamily={MONO} fontSize="9" letterSpacing="1.2">
        relative cost per node
      </text>
    </Frame>
  )
}

// A batch pipeline with the exception branch that keeps the load honest.
function Pipeline() {
  const steps = [
    { title: '01  Source systems', note: 'relational rows + event payloads' },
    { title: '02  Typed extraction', note: 'JSONB paths → columns' },
    { title: '03  Master-data enrich', note: 'left join, unmatched kept' },
    { title: '04  Validate', note: 'business rules, idempotent' },
    { title: '05  Reporting dataset', note: 'reconciled counts' },
  ]
  return (
    <Frame id="pipeline">
      <Caption text="BATCH INTEGRATION" />
      {steps.map((s, i) => {
        const y = 76 + i * 56
        const hot = i === 2
        return (
          <g key={s.title}>
            <Node x={150} y={y} w={280} h={44} title={s.title} note={s.note} tone={hot ? 'hot' : 'plain'} />
            {i < steps.length - 1 && <Arrow x={290} y1={y + 44} y2={y + 56} />}
          </g>
        )
      })}
      <g>
        <path d="M430 258 H 468" stroke={line} strokeDasharray="3 3" strokeWidth="1" fill="none" />
        <rect x="468" y="236" width="98" height="44" rx="6" fill={surface} stroke={line} strokeWidth="1" />
        <text x="480" y="255" fill={signal} fontFamily={MONO} fontSize="9.5">
          exceptions
        </text>
        <text x="480" y="268" fill={faint} fontFamily={MONO} fontSize="8.5" letterSpacing="0.4">
          with reason
        </text>
      </g>
    </Frame>
  )
}

// Reconciled rows: matched, unmatched, and the ones that came back.
function Reconcile() {
  const cols = 9
  const size = 26
  const gap = 6
  const originX = 320 - (cols * (size + gap) - gap) / 2
  const unmatched = new Set([3, 4, 12, 13, 22, 30, 40, 41])
  const recovered = new Set([12, 13, 40])
  return (
    <Frame id="reconcile">
      <Caption text="SOURCE vs ACKNOWLEDGED" />
      {Array.from({ length: 45 }).map((_, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const x = originX + c * (size + gap)
        const y = 84 + r * (size + gap)
        const bad = unmatched.has(i)
        const back = recovered.has(i)
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={size}
            height={size}
            rx="4"
            fill={back ? 'color-mix(in oklab, var(--color-signal) 18%, transparent)' : bad ? 'color-mix(in oklab, var(--color-accent) 14%, transparent)' : surface}
            stroke={back ? signal : bad ? accent : line}
            strokeWidth="1"
          />
        )
      })}
      <g fontFamily={MONO} fontSize="9" letterSpacing="0.8">
        <rect x="150" y="300" width="9" height="9" rx="2" fill={surface} stroke={line} />
        <text x="166" y="308" fill={muted}>
          matched
        </text>
        <rect x="238" y="300" width="9" height="9" rx="2" fill="none" stroke={accent} />
        <text x="254" y="308" fill={muted}>
          unmatched
        </text>
        <rect x="344" y="300" width="9" height="9" rx="2" fill="none" stroke={signal} />
        <text x="360" y="308" fill={muted}>
          recovered
        </text>
      </g>
      <text x="150" y="344" fill={faint} fontFamily={MONO} fontSize="9" letterSpacing="1.2">
        per record, not per batch
      </text>
    </Frame>
  )
}

// Device identity and connection identity as separate objects.
function Hierarchy() {
  const nodes = [
    { x: 288, y: 78, w: 64, label: 'zone' },
    { x: 176, y: 168, w: 64, label: 'feeder' },
    { x: 288, y: 168, w: 64, label: 'feeder' },
    { x: 400, y: 168, w: 64, label: 'feeder' },
    { x: 232, y: 258, w: 64, label: 'meter' },
    { x: 344, y: 258, w: 64, label: 'meter' },
  ]
  return (
    <Frame id="hierarchy">
      <Caption text="ASSET HIERARCHY, EFFECTIVE-DATED" />
      <g stroke={line} strokeWidth="1" fill="none">
        <path d="M320 106 V 137 H 208 V 168" />
        <path d="M320 137 V 168" />
        <path d="M320 137 H 432 V 168" />
        <path d="M208 208 V 233 H 264 V 258" />
        <path d="M432 208 V 233 H 376 V 258" />
      </g>
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x} y={n.y} width={n.w} height="32" rx="5" fill={surface} stroke={i < 4 ? line : accent} strokeWidth="1" />
          <text x={n.x + n.w / 2} y={n.y + 20} textAnchor="middle" fill="var(--color-fg)" fontFamily={MONO} fontSize="9.5">
            {n.label}
          </text>
        </g>
      ))}
      {/* replacement event: the connection keeps its history */}
      <g stroke={accent} strokeWidth="1" fill="none" strokeDasharray="3 3">
        <path d="M296 290 V 316 H 200" />
      </g>
      <circle cx="296" cy="290" r="2.5" fill={accent} />
      <text x="150" y="334" fill={accent} fontFamily={MONO} fontSize="9" letterSpacing="1.2">
        REPLACED 2025-03
      </text>
      <text x="150" y="352" fill={faint} fontFamily={MONO} fontSize="8.5" letterSpacing="0.6">
        connection history intact
      </text>
    </Frame>
  )
}

export function CaseVisual({ kind, className }: { kind: VisualKey; className?: string }) {
  const body = kind === 'plan' ? <Plan /> : kind === 'pipeline' ? <Pipeline /> : kind === 'reconcile' ? <Reconcile /> : <Hierarchy />
  return <div className={className}>{body}</div>
}
