import { useState } from 'react'
import type { CSSProperties } from 'react'
import { arePeers } from '../grid'
import { candidates, coordinate, DIGITS, SINGLE_GRID, TARGET } from './specimens'
import './laboratory.css'

export function Variants({ items, value, param = 'variant' }: { items: readonly (readonly [string, string])[], value: string, param?: string }) {
  return <nav className="variants" aria-label={`${param} alternatives`}>{items.map(([id, title]) => {
    const search = new URLSearchParams(location.search); search.set(param, id)
    return <a key={id} href={`?${search}`} aria-current={value === id ? 'page' : undefined}>{title}</a>
  })}</nav>
}
export function Board({ grid = SINGLE_GRID, selected = TARGET, onSelect, notes = false, focusDigit = 0, witnessDigit = 0, placed = false, quiet = false }: {
  grid?: readonly number[], selected?: number, onSelect?: (i: number) => void, notes?: boolean, focusDigit?: number, witnessDigit?: number, placed?: boolean, quiet?: boolean
}) {
  const effective = placed ? grid.map((v, i) => i === TARGET ? 4 : v) : grid
  return <div className={`study-board ${quiet ? 'quiet-board' : ''}`} role="group" aria-label="Sudoku state: 9 rows and 9 columns">
    {grid.map((v, i) => {
      const available = candidates(effective, i)
      const derived = placed && i === TARGET
      const label = `${coordinate(i)}: ${v ? `given ${v}` : derived ? 'derived 4' : `candidates ${available.join(', ')}`}${selected === i ? ', selected' : ''}${witnessDigit && v === witnessDigit && arePeers(i, selected) ? ', peer witness' : ''}`
      const content = v || derived ? <span className={derived ? 'derived-digit' : 'given-digit'}>{v || 4}</span> : notes ? <span className="pencil">{DIGITS.map(d => <span key={d} className={focusDigit && d !== focusDigit ? 'filtered-mark' : ''}>{available.includes(d) ? d : ''}</span>)}</span> : <span className="blank-mark">{selected === i ? '·' : ''}</span>
      const classes = `study-cell ${selected === i ? 'is-selected' : ''} ${arePeers(i, selected) ? 'is-peer' : ''} ${witnessDigit && v === witnessDigit && arePeers(i, selected) ? 'is-witness' : ''}`
      const style = { borderRightWidth: i % 9 === 2 || i % 9 === 5 ? 2 : 1, borderBottomWidth: Math.floor(i / 9) === 2 || Math.floor(i / 9) === 5 ? 2 : 1 } as CSSProperties
      return onSelect ? <button type="button" className={classes} style={style} key={i} aria-label={label} aria-pressed={selected === i} onClick={() => onSelect(i)}>{content}</button> : <span className={classes} style={style} key={i} role="img" aria-label={label}>{content}</span>
    })}
  </div>
}
export function SpecimenNote({ hidden = false }: { hidden?: boolean }) {
  return <p className="specimen-note">{hidden ? 'EX-N02-LAB · Original verified EX-P04 givens; no prior placements or eliminations.' : 'EX-N01-LAB · Constructed from the verified EX-P04 completion; no prior placements or eliminations. A completion is checked; uniqueness is not claimed.'} Standard 9×9 rules. Small marks are peer-legal candidates, not probabilities.</p>
}
export function RevealSingle() {
  const [placed, setPlaced] = useState(false)
  return <><Board placed={placed}/><button className="text-button" onClick={() => setPlaced(!placed)}>{placed ? 'Restore the question' : 'Reveal the remaining value'}</button><p className="figure-caption" aria-live="polite">{placed ? 'r5c5 = 4. Every other digit occurs in a peer. Underline = derived value.' : 'The centre cell sees eight different digits. What is missing?'}</p></>
}
