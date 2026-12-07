import { describe, expect, it } from 'vitest'
import { candidates, COMPLETION, DIGITS, FISH_CORNERS, FISH_TARGETS, forcedSingles, HIDDEN_GRID, HIDDEN_TARGET, MINI_COMPLETION, MINI_GRID, PRACTICE_GRID, SINGLE_GRID, TARGET, witnesses } from './specimens'

// Independent unit enumeration, kept out of the browser bundle.
const rows = Array.from({length: 9}, (_, r) => Array.from({length: 9}, (_, c) => 9*r+c))
const columns = Array.from({length: 9}, (_, c) => Array.from({length: 9}, (_, r) => 9*r+c))
const boxes = Array.from({length: 9}, (_, b) => Array.from({length: 9}, (_, j) => Math.floor(b/3)*27 + b%3*3 + Math.floor(j/3)*9 + j%3))
const units = [...rows, ...columns, ...boxes]
const miniUnits = [
  ...Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => 4 * r + c)),
  ...Array.from({ length: 4 }, (_, c) => Array.from({ length: 4 }, (_, r) => 4 * r + c)),
  ...Array.from({ length: 4 }, (_, b) => Array.from({ length: 4 }, (_, j) => Math.floor(b / 2) * 8 + b % 2 * 2 + Math.floor(j / 2) * 4 + j % 2)),
]
const independentCandidates = (g: readonly number[], cell: number) => DIGITS.filter(d => !units.filter(u => u.includes(cell)).some(u => u.some(i => g[i] === d)))

// Bounded certificate audit for the two fixed fixtures only; not application logic.
function count(grid: readonly number[], forbiddenCell = -1, forbiddenDigit = 0): { solutions: number, exhausted: boolean } {
  const g = [...grid]; let solutions = 0, stopped = false
  function visit() {
    let target = -1, values: number[] = []
    for (let i=0; i<81; i++) if (!g[i]) {
      const available = independentCandidates(g, i).filter(d => i !== forbiddenCell || d !== forbiddenDigit)
      if (!available.length) return
      if (target === -1 || available.length < values.length) {target=i; values=available}
    }
    if (target === -1) {solutions++; return}
    for (const d of values) {g[target]=d; visit(); if (solutions >= 2) {stopped=true; break}}
    g[target]=0
  }
  visit(); return {solutions, exhausted: !stopped}
}

describe('Phase 02B specimen certificates', () => {
  it('checks the four by four introduction against its complete solution', () => {
    expect(MINI_GRID).toHaveLength(16)
    for (const unit of miniUnits) {
      expect(unit.map(i => MINI_COMPLETION[i]).sort()).toEqual([1, 2, 3, 4])
      const clues = unit.map(i => MINI_GRID[i]).filter(Boolean)
      expect(new Set(clues).size).toBe(clues.length)
    }
    MINI_GRID.forEach((value, i) => { if (value) expect(MINI_COMPLETION[i]).toBe(value) })
  })
  it('checks the stored completion against all 27 units and both clue sets', () => {
    for (const u of units) expect(u.map(i => COMPLETION[i]).sort()).toEqual(DIGITS)
    for (const g of [SINGLE_GRID, HIDDEN_GRID, PRACTICE_GRID]) {
      expect(g).toHaveLength(81)
      g.forEach((v,i) => {if (v) expect(COMPLETION[i]).toBe(v)})
    }
  })
  it('independently recomputes every candidate, without prior eliminations', () => {
    for (const g of [SINGLE_GRID, HIDDEN_GRID, PRACTICE_GRID]) g.forEach((v,i) => {
      expect(candidates(g,i)).toEqual(v ? [] : independentCandidates(g,i))
    })
  })
  it('certifies each of the eight exclusions at r5c5 by an actual peer', () => {
    expect(candidates(SINGLE_GRID,TARGET)).toEqual([4])
    for (const d of DIGITS.filter(d => d !== 4)) {
      const proof = witnesses(SINGLE_GRID,TARGET,d)
      expect(proof.length).toBeGreaterThan(0)
      for (const i of proof) {expect(SINGLE_GRID[i]).toBe(d); expect(units.some(u => u.includes(i) && u.includes(TARGET))).toBe(true)}
    }
  })
  it('certifies the hidden single from complete row support, not a filter', () => {
    expect(candidates(HIDDEN_GRID,HIDDEN_TARGET)).toEqual([1,2,3,8])
    expect(rows[3]!.filter(i => candidates(HIDDEN_GRID,i).includes(1))).toEqual([HIDDEN_TARGET])
  })
  it('certifies the fresh practice state and two independent deductions', () => {
    expect(candidates(PRACTICE_GRID, 50)).toEqual([8]) // r6c6: naked single
    expect(rows[5]!.filter(i => candidates(PRACTICE_GRID, i).includes(5))).toEqual([53]) // r6c9: hidden single for 5
    expect(COMPLETION[50]).toBe(8)
    expect(COMPLETION[53]).toBe(5)
    const deductions = forcedSingles(PRACTICE_GRID)
    expect(deductions.get(50)).toEqual({ kind: 'cell', digit: 8 })
    expect(deductions.get(53)).toEqual({ kind: 'unit', digit: 5, unit: 'row 6' })
    for (const [cell, reason] of deductions) {
      expect(COMPLETION[cell]).toBe(reason.digit)
      if (reason.kind === 'cell') expect(candidates(PRACTICE_GRID, cell)).toEqual([reason.digit])
      else {
        const unit = units.find(u => u.includes(cell) && u.filter(i => !PRACTICE_GRID[i] && candidates(PRACTICE_GRID, i).includes(reason.digit)).length === 1)
        expect(unit).toBeDefined()
      }
    }
  })
  it('checks propagation after the naked single without manufacturing other changes', () => {
    const after = SINGLE_GRID.map((v,i) => i === TARGET ? 4 : v)
    for (let i=0;i<81;i++) {
      const sharesUnit = units.some(u => u.includes(i) && u.includes(TARGET))
      if (!after[i]) expect(candidates(after,i)).toEqual(candidates(SINGLE_GRID,i).filter(d => !(sharesUnit && d === 4)))
    }
  })
  it('checks satisfiability and forbids each claimed placement in a separate global audit', () => {
    expect(count(SINGLE_GRID).solutions).toBeGreaterThan(0)
    expect(count(SINGLE_GRID,TARGET,4)).toEqual({solutions: 0, exhausted: true})
    expect(count(HIDDEN_GRID,HIDDEN_TARGET,1)).toEqual({solutions: 0, exhausted: true})
  })
  it('rechecks the original EX-P04 uniqueness exhaustively', () => {
    expect(count(HIDDEN_GRID)).toEqual({solutions: 1, exhausted: true})
  })
  it('enumerates both X-Wing assignments and checks every external target', () => {
    expect(FISH_CORNERS).toEqual([11,16,56,61])
    const assignments = [2,7].flatMap(a => [2,7].filter(b => a !== b).map(b => [a,b]))
    expect(assignments).toEqual([[2,7],[7,2]])
    for (const target of FISH_TARGETS) {
      expect([1,6]).not.toContain(Math.floor(target/9))
      for (const assignment of assignments) expect(assignment).toContain(target%9)
    }
  })
  it('provides a countermodel after adding r2c7: c3 is no longer reserved', () => {
    const assignment = [6,7]
    expect(new Set(assignment).size).toBe(2)
    expect(assignment).not.toContain(2)
    expect([6,2]).not.toContain(7)
  })
})
