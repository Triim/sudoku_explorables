import { describe, expect, it } from 'vitest'
import { arePeers, conflictingCells, enterDigit, INITIAL_GRID } from './grid'

describe('smoke fixture and local interactions', () => {
  it('preserves the checked 17-clue fixture without initial conflicts', () => {
    expect(INITIAL_GRID).toHaveLength(81)
    expect(INITIAL_GRID.filter(Boolean)).toHaveLength(17)
    expect(conflictingCells(INITIAL_GRID).size).toBe(0)
    const solution = '693784512487512936125963874932651487568247391741398625319475268856129743274836159'.split('').map(Number)
    expect(conflictingCells(solution).size).toBe(0)
    INITIAL_GRID.forEach((value, i) => { if (value) expect(value).toBe(solution[i]) })
  })

  it('finds 20 distinct peers and excludes the cell itself', () => {
    for (const cell of [0, 40, 80]) {
      expect(Array.from({ length: 81 }, (_, i) => i).filter((i) => arePeers(cell, i))).toHaveLength(20)
      expect(arePeers(cell, cell)).toBe(false)
    }
    expect(arePeers(0, 10)).toBe(true)
    expect(arePeers(0, 40)).toBe(false)
  })

  it.each([[0, 8], [0, 72], [0, 10]])('detects a repeated digit at %i and %i', (a, b) => {
    const grid = Array<number>(81).fill(0)
    grid[a] = 5; grid[b] = 5
    expect([...conflictingCells(grid)]).toEqual([a, b])
  })

  it('allows the same digit outside shared units', () => {
    const grid = Array<number>(81).fill(0)
    grid[0] = 5; grid[40] = 5
    expect(conflictingCells(grid).size).toBe(0)
  })

  it('protects givens, rejects malformed edits, and allows clearing an entry', () => {
    expect(enterDigit(INITIAL_GRID, 7, 9)).toBe(INITIAL_GRID)
    for (const digit of [-1, 10, 1.5, NaN]) expect(enterDigit(INITIAL_GRID, 0, digit)).toBe(INITIAL_GRID)
    for (const cell of [-1, 81, .5, NaN]) expect(enterDigit(INITIAL_GRID, cell, 2)).toBe(INITIAL_GRID)
    const edited = enterDigit(INITIAL_GRID, 0, 1)
    expect(conflictingCells(edited)).toEqual(new Set([0, 7]))
    expect(enterDigit(edited, 0, 0)).toEqual(INITIAL_GRID)
    expect(INITIAL_GRID[0]).toBe(0)
  })
})
