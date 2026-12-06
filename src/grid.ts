// EX-P04: exact initial clues independently verified in Phase 01.
// Provenance and solution-count certificate: docs/examples/EX-P04_VERIFICATION.md.
// The smoke test claims only local consistency; it does not solve the puzzle.
export const INITIAL_GRID: readonly number[] = Object.freeze(
  ('000000010' + '400000000' + '020000000' + '000050407' +
   '008000300' + '001090000' + '300400200' + '050100000' + '000806000')
    .split('').map(Number),
)

export function arePeers(a: number, b: number): boolean {
  if (a === b) return false
  const rowA = Math.floor(a / 9), rowB = Math.floor(b / 9)
  const colA = a % 9, colB = b % 9
  return rowA === rowB || colA === colB ||
    (Math.floor(rowA / 3) === Math.floor(rowB / 3) && Math.floor(colA / 3) === Math.floor(colB / 3))
}

export function conflictingCells(grid: readonly number[]): Set<number> {
  const conflicts = new Set<number>()
  for (let a = 0; a < 81; a++) {
    for (let b = a + 1; b < 81; b++) {
      if (grid[a] !== 0 && grid[a] === grid[b] && arePeers(a, b)) {
        conflicts.add(a)
        conflicts.add(b)
      }
    }
  }
  return conflicts
}

export function enterDigit(grid: readonly number[], cell: number, digit: number): readonly number[] {
  if (!Number.isInteger(cell) || cell < 0 || cell > 80 ||
      INITIAL_GRID[cell] !== 0 || !Number.isInteger(digit) || digit < 0 || digit > 9) return grid
  return grid.map((value, index) => index === cell ? digit : value)
}
