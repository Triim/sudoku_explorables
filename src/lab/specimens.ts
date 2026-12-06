import { arePeers, INITIAL_GRID } from '../grid'

// EX-N01-LAB: subset of the checked EX-P04 completion. No prior moves.
// This is an independently constructed teaching state, not progress on EX-P04.
export const SINGLE_GRID = '600700010080010006005063800900050080568207091001090600010470060800009003004030100'.split('').map(Number)
export const COMPLETION = '693784512487512936125963874932651487568247391741398625319475268856129743274836159'.split('').map(Number)
export const TARGET = 40
export const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]
export function candidates(grid: readonly number[], cell: number): number[] {
  return grid[cell] ? [] : DIGITS.filter(d => !grid.some((v, i) => v === d && arePeers(cell, i)))
}
export function witnesses(grid: readonly number[], cell: number, digit: number): number[] {
  return grid.flatMap((v, i) => v === digit && arePeers(cell, i) ? [i] : [])
}
export function coordinate(i: number): string { return `r${Math.floor(i / 9) + 1}c${i % 9 + 1}` }
export const HIDDEN_GRID = INITIAL_GRID
export const HIDDEN_TARGET = 32
// EX-F01-SCHEMA: conditional one-digit support; never claimed as a full puzzle.
export const FISH_CORNERS = [11, 16, 56, 61] // r2/r7 × c3/c8
export const FISH_TARGETS = [29, 43, 74]
export const copy = {
  en: {
    title: 'What absence makes visible.', subtitle: 'Negative Space',
    lead: 'An empty cell is not an absence of information. Its neighbours are already telling us what it cannot contain.',
    body: 'Each row, column and box contains the digits 1 to 9, once each. Follow the constraints into the centre. Eight possibilities fall away. What remains is not a guess.',
    caption: 'r5c5 · eight exclusions, one necessary value',
  },
  ru: {
    title: 'Что становится видимым в пустоте.', subtitle: 'Негативное пространство',
    lead: 'Пустая клетка — не отсутствие информации. Соседние клетки уже подсказывают, каких цифр в ней быть не может.',
    body: 'В каждой строке, столбце и блоке цифры от 1 до 9 встречаются ровно один раз. Проследите ограничения до центра. Восемь возможностей исчезают. Оставшаяся цифра — не догадка.',
    caption: 'r5c5 · восемь исключений, одно необходимое значение',
  },
}
