import { describe, expect, it } from 'vitest'
import {
  alternate, clueGrid, COMPLETION, evidence, groups, HIDDEN_TARGET, locations,
  MINI_COMPLETION, MINI_GRID, numbers, options, practiceGrid, relations, removedClue,
  single, singleGrid, TARGET, writeDigit,
} from './logic'

function completions(initial: readonly number[]) {
  const size = Math.sqrt(initial.length)
  const box = Math.sqrt(size)
  const rows = Array.from({ length: size }, () => new Set<number>())
  const columns = Array.from({ length: size }, () => new Set<number>())
  const boxes = Array.from({ length: size }, () => new Set<number>())
  const cellUnits = initial.map((_, i) => {
    const row = Math.floor(i / size), col = i % size
    return [rows[row]!, columns[col]!, boxes[Math.floor(row / box) * box + Math.floor(col / box)]!]
  })
  const values = initial.slice()
  for (const [i, digit] of initial.entries()) {
    if (!digit) continue
    const units = cellUnits[i]!
    if (units.some(unit => unit.has(digit))) return []
    units.forEach(unit => unit.add(digit))
  }
  const found: number[][] = []
  function search() {
    let next = -1
    let allowed: number[] = []
    for (const [i, digit] of values.entries()) {
      if (digit) continue
      const available = numbers(size).filter(n => cellUnits[i]!.every(unit => !unit.has(n)))
      if (!available.length) return
      if (next === -1 || available.length < allowed.length) { next = i; allowed = available }
      if (allowed.length === 1) break
    }
    if (next === -1) { found.push(values.slice()); return }
    for (const digit of allowed) {
      values[next] = digit
      cellUnits[next]!.forEach(unit => unit.add(digit))
      search()
      cellUnits[next]!.forEach(unit => unit.delete(digit))
      values[next] = 0
      if (found.length === 2) return
    }
  }
  search()
  return found
}

describe('Phase 03S specimens', () => {
  it('counts one solution with seventeen clues and certifies both shown completions after removal', () => {
    expect(clueGrid.filter(Boolean)).toHaveLength(17)
    expect(completions(clueGrid)).toEqual([COMPLETION])
    const reduced = writeDigit(clueGrid, removedClue, 0)
    expect(completions(reduced)).toHaveLength(2)
    for (const complete of [COMPLETION, alternate]) {
      expect(completions(complete)).toEqual([complete])
      expect(reduced.every((value, i) => !value || value === complete[i])).toBe(true)
    }
    expect(COMPLETION[removedClue]).toBe(1)
    expect(alternate[removedClue]).toBe(7)
    expect(COMPLETION.filter((value, i) => value !== alternate[i])).toHaveLength(53)
  })

  it('traces the centre deduction through the row, column and box, then propagates it', () => {
    expect(singleGrid.every((value, i) => !value || value === COMPLETION[i])).toBe(true)
    const stages = relations.map((_, depth) => numbers(9).filter(digit =>
      !evidence(singleGrid, TARGET, digit).some(item => relations.slice(0, depth + 1).includes(item.relation))))
    expect(stages).toEqual([[3, 4, 6], [3, 4], [4]])
    expect(single(singleGrid, TARGET, 4)).toBe('клетка')
    const after = writeDigit(singleGrid, TARGET, 4)
    const changes = singleGrid.flatMap((value, i) =>
      i !== TARGET && !value && options(singleGrid, i).includes(4) && !options(after, i).includes(4) ? [i] : [])
    expect(changes.length).toBeGreaterThan(0)
    const peers = Object.values(groups(9, TARGET)).flat()
    expect(changes.every(index => peers.includes(index))).toBe(true)
  })

  it('finds one place for 1 even though that cell has several candidates', () => {
    expect(options(clueGrid, HIDDEN_TARGET)).toEqual([1, 2, 3, 8])
    expect(locations(clueGrid, groups(9, HIDDEN_TARGET).ряд, 1)).toEqual([HIDDEN_TARGET])
    expect(single(clueGrid, HIDDEN_TARGET, 1)).toBe('ряд')
  })

  it.each([MINI_GRID, practiceGrid].map(grid => ({ grid })))('certifies a unique 4×4 completion reachable by singles', ({ grid }) => {
    expect(completions(grid)).toEqual([MINI_COMPLETION])
    let state: readonly number[] = grid
    while (state.includes(0)) {
      const index = state.findIndex((value, i) => !value && single(state, i, MINI_COMPLETION[i]!))
      expect(index).toBeGreaterThanOrEqual(0)
      state = writeDigit(state, index, MINI_COMPLETION[index]!)
    }
    expect(state).toEqual(MINI_COMPLETION)
  })

  it('offers both kinds of single in the independent 4×4', () => {
    expect(options(practiceGrid, 0)).toEqual([1, 4])
    expect(single(practiceGrid, 0, 1)).toBe('ряд')
    expect(single(practiceGrid, 0, 4)).toBeUndefined()
    expect(practiceGrid.some((value, i) => !value && single(practiceGrid, i, MINI_COMPLETION[i]!) === 'клетка')).toBe(true)
  })
})
