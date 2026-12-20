import { INITIAL_GRID } from '../grid'
import { COMPLETION, HIDDEN_TARGET, MINI_GRID, MINI_COMPLETION, SINGLE_GRID, TARGET } from '../lab/specimens'

export { COMPLETION, HIDDEN_TARGET, MINI_GRID, MINI_COMPLETION, TARGET }
export const clueGrid = INITIAL_GRID
export const removedClue = 7
export const alternate = '865942173493761852127583964639258417548617329271394586386475291754129638912836745'.split('').map(Number)
export const singleGrid = writeDigit(writeDigit(writeDigit(SINGLE_GRID, 37, 0), 76, 0), 48, 3)
export const practiceGrid = '0230301021000000'.split('').map(Number)

export const relations = ['ряд', 'столбец', 'квадрат'] as const
export type Relation = typeof relations[number]
export const relationPhrase = { ряд: 'в ряду', столбец: 'в столбце', квадрат: 'в квадрате' }
export const numbers = (n: number) => Array.from({ length: n }, (_, i) => i + 1)

export function groups(size: number, cell: number): Record<Relation, number[]> {
  const boxSize = Math.sqrt(size)
  const row = Math.floor(cell / size)
  const col = cell % size
  const corner = Math.floor(row / boxSize) * boxSize * size + Math.floor(col / boxSize) * boxSize
  return {
    ряд: numbers(size).map((_, i) => row * size + i),
    столбец: numbers(size).map((_, i) => col + i * size),
    квадрат: numbers(size).map((_, i) => corner + Math.floor(i / boxSize) * size + i % boxSize),
  }
}

export function evidence(grid: readonly number[], cell: number, digit: number) {
  const units = groups(Math.sqrt(grid.length), cell)
  return relations.flatMap(relation => units[relation].flatMap(index =>
    index !== cell && grid[index] === digit ? [{ relation, index }] : []))
}

export function options(grid: readonly number[], cell: number) {
  return grid[cell] ? [] : numbers(Math.sqrt(grid.length)).filter(digit => !evidence(grid, cell, digit).length)
}

export function locations(grid: readonly number[], unit: readonly number[], digit: number) {
  return unit.filter(index => options(grid, index).includes(digit))
}

export function single(grid: readonly number[], cell: number, digit: number): 'клетка' | Relation | undefined {
  const allowed = options(grid, cell)
  if (!allowed.includes(digit)) return
  if (allowed.length === 1) return 'клетка'
  const units = groups(Math.sqrt(grid.length), cell)
  return relations.find(relation => locations(grid, units[relation], digit).length === 1)
}

export function writeDigit(grid: readonly number[], cell: number, digit: number) {
  return grid.map((value, index) => index === cell ? digit : value)
}
