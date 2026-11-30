import type { GuitarPosition } from '../lib/midiPlayback'
import './VirtualFretboard.css'

interface Props { activePositions: GuitarPosition[] }

const STRINGS = [
  { number: 6, note: 'Mi' }, { number: 5, note: 'La' }, { number: 4, note: 'Re' },
  { number: 3, note: 'Sol' }, { number: 2, note: 'Si' }, { number: 1, note: 'Mi' },
]
const LEFT = 48
const RIGHT = 548
const TOP = 25
const BOTTOM = 155
const FRET_COUNT = 12

export function VirtualFretboard({ activePositions }: Props) {
  const active = new Set(activePositions.map((p) => p.string + '-' + p.fret))
  const x = (fret: number) => LEFT + ((RIGHT - LEFT) * fret) / FRET_COUNT
  const y = (string: number) => TOP + ((BOTTOM - TOP) * (6 - string)) / 5

  return (
    <section className="virtual-fretboard" aria-label="Mástil virtual de guitarra">
      <div className="virtual-fretboard-heading"><strong>Mástil virtual</strong><span>Mano izquierda</span></div>
      <div className="virtual-fretboard-scroll">
        <svg viewBox="0 0 590 190" role="img" aria-label="Sexta cuerda grave arriba; primera cuerda aguda abajo">
          <rect x={LEFT} y={TOP - 8} width={RIGHT - LEFT} height={BOTTOM - TOP + 16} rx="3" className="fretboard-wood" />
          {Array.from({ length: FRET_COUNT + 1 }, (_, fret) => (
            <g key={fret}>
              <line x1={x(fret)} y1={TOP - 8} x2={x(fret)} y2={BOTTOM + 8}
                className={fret === 0 ? 'fretboard-nut' : 'fretboard-fret'} />
              {fret > 0 && <text x={(x(fret - 1) + x(fret)) / 2} y="181" className="fretboard-number">{fret}</text>}
            </g>
          ))}
          {STRINGS.map(({ number, note }) => {
            const open = active.has(number + '-0')
            return (
              <g key={number}>
                <text x="8" y={y(number) + 4} className="fretboard-string-label">{number}ª</text>
                <text x="28" y={y(number) + 4} className="fretboard-note-label">{note}</text>
                <line x1={LEFT - 3} y1={y(number)} x2={RIGHT} y2={y(number)}
                  className={'fretboard-string' + (open ? ' is-active' : '')} />
                {open && <circle cx={LEFT - 13} cy={y(number)} r="6" className="fretboard-open-indicator" />}
              </g>
            )
          })}
          {activePositions.filter((p) => p.fret > 0).map((p) => (
            <circle key={p.string + '-' + p.fret} cx={(x(p.fret - 1) + x(p.fret)) / 2}
              cy={y(p.string)} r="10" className="fretboard-active-dot" />
          ))}
        </svg>
      </div>
      <div className="virtual-fretboard-legend">
        <span><i className="fretboard-legend-dot" /> Traste presionado</span>
        <span><i className="fretboard-legend-open" /> Cuerda al aire</span>
      </div>
    </section>
  )
}
