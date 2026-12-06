import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { arePeers, conflictingCells, enterDigit, INITIAL_GRID } from '../grid'

export default function GridSmoke() {
  const [grid, setGrid] = useState(INITIAL_GRID)
  const [selected, setSelected] = useState(0)
  const cells = useRef<(HTMLButtonElement | null)[]>([])
  const conflicts = conflictingCells(grid)
  const given = INITIAL_GRID[selected] !== 0

  function write(digit: number) {
    setGrid((current) => enterDigit(current, selected, digit))
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, cell: number) {
    const row = Math.floor(cell / 9), col = cell % 9
    const moves: Record<string, number> = {
      ArrowLeft: row * 9 + Math.max(0, col - 1),
      ArrowRight: row * 9 + Math.min(8, col + 1),
      ArrowUp: Math.max(0, row - 1) * 9 + col,
      ArrowDown: Math.min(8, row + 1) * 9 + col,
      Home: row * 9,
      End: row * 9 + 8,
    }
    const next = moves[event.key]
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (next !== undefined) {
      event.preventDefault()
      setSelected(next)
      cells.current[next]?.focus()
    } else if (/^[1-9]$/.test(event.key)) {
      event.preventDefault()
      write(Number(event.key))
    } else if (['Backspace', 'Delete', '0'].includes(event.key)) {
      event.preventDefault()
      write(0)
    }
  }

  return <section className="grid-demo" aria-label="Interactive Sudoku smoke test">
    <div>
      <div className="board" role="group" aria-label="Sudoku cells" aria-describedby="grid-help">
        {grid.map((digit, cell) => {
          const fixed = INITIAL_GRID[cell] !== 0
          const conflict = conflicts.has(cell)
          return <button
            key={cell}
            ref={(element) => { cells.current[cell] = element }}
            type="button"
            data-cell={cell}
            className={['cell', fixed ? 'given' : 'entry', cell === selected ? 'selected' : '',
              arePeers(cell, selected) ? 'peer' : '', conflict ? 'conflict' : ''].join(' ')}
            aria-label={`Row ${Math.floor(cell / 9) + 1}, column ${cell % 9 + 1}, ${digit || 'empty'}${fixed ? ', given' : ''}${conflict ? ', conflict' : ''}`}
            aria-pressed={cell === selected}
            tabIndex={cell === selected ? 0 : -1}
            onFocus={() => setSelected(cell)}
            onClick={() => setSelected(cell)}
            onKeyDown={(event) => onKey(event, cell)}
          >{digit || ''}{conflict && <span className="conflict-mark" aria-hidden="true">!</span>}</button>
        })}
        <svg className="grid-lines" viewBox="0 0 90 90" aria-hidden="true">
          <path d="M30 0V90 M60 0V90 M0 30H90 M0 60H90" />
        </svg>
      </div>
      <p className="legend">Bold digits are fixed clues. <span aria-hidden="true">!</span> marks a repeated digit.</p>
    </div>
    <div className="controls">
      <h2>Try the grid</h2>
      <p id="grid-help">Select a cell, then use a digit below or your keyboard. Arrow keys move between cells; Delete clears an entry.</p>
      <p className="selection" aria-live="polite">Row {Math.floor(selected / 9) + 1}, column {selected % 9 + 1} · {given ? 'Fixed clue' : 'Editable cell'}</p>
      <div className="keypad" aria-label="Enter a digit">
        {Array.from({ length: 9 }, (_, i) => <button key={i} type="button" disabled={given} onClick={() => write(i + 1)}>{i + 1}</button>)}
      </div>
      <div className="actions">
        <button type="button" disabled={given || grid[selected] === 0} onClick={() => write(0)}>Clear cell</button>
        <button type="button" onClick={() => { setGrid(INITIAL_GRID); setSelected(0) }}>Reset grid</button>
      </div>
      <p role="status" className={conflicts.size ? 'status has-conflicts' : 'status'}>
        {conflicts.size ? `Conflict: ${conflicts.size} cells share a repeated digit in a row, column, or box.` : 'No repeated digits in a row, column, or box.'}
      </p>
      <p className="muted">This checks local conflicts only. A move without a conflict is not necessarily a correct solution.</p>
    </div>
  </section>
}
