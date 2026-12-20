import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

test('the opening teaches one deduction from row to square', async ({ page, request, baseURL }, info) => {
  const dir = process.env.ARTIFACT_DIR || 'artifacts/phase03s'
  await mkdir(dir, { recursive: true })
  const capture = (name: string) => page.screenshot({ path: `${dir}/${info.project.name}-${name}.png`, animations: 'disabled' })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('requestfailed', req => errors.push(req.url()))
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`) })

  if (process.env.EXPECTED_COMMIT) {
    await expect.poll(async () => {
      const response = await request.get(`review.json?t=${Date.now()}`)
      return response.ok() ? (await response.json()).commit : null
    }, { timeout: 60_000 }).toBe(process.env.EXPECTED_COMMIT)
  }

  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.getByRole('heading', { name: 'Судоку', exact: true })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(info.project.use.viewport!.width)
  expect(await page.locator('p, button, a, .tile, .reader-cell, .reader-mark').evaluateAll(elements =>
    elements.filter(element => parseFloat(getComputedStyle(element).fontSize) < 18).length)).toBe(0)
  const fonts = await page.evaluate(async () => {
    const cyrillic = await document.fonts.load('400 21px Literata', 'Судоку')
    const digits = await document.fonts.load('400 21px Literata', '1234')
    const title = await document.fonts.load('400 160px "Noto Sans JP"', '間')
    return [cyrillic.length, digits.length, title.length]
  })
  expect(fonts).toEqual([1, 1, 1])
  await capture('opening')

  await page.getByRole('link', { name: 'Начать' }).click()
  await expect(page.getByRole('heading', { name: 'Одна пустая клетка' })).toBeInViewport()

  const first = page.locator('.first-row')
  await first.getByRole('button', { name: '1' }).click()
  await expect(first.getByRole('status')).toContainText('Число 1 уже есть')
  await expect(first.locator('[data-witness=true]')).toHaveText('1')
  await first.getByRole('button', { name: '2' }).press('Enter')
  await expect(first.locator('.opening-cell')).toHaveText('2')
  await first.locator('.strip').scrollIntoViewIfNeeded()
  await capture('row')

  const crossing = page.locator('.crossing')
  const board = crossing.locator('#crossing-figure')
  const visible = board.locator('[data-visible=true]')
  await expect(visible).toHaveCount(4)
  await crossing.getByRole('button', { name: 'Открыть столбец' }).click()
  await expect(visible).toHaveCount(7)
  const column = crossing.getByRole('button', { name: 'столбце', exact: true })
  if (info.project.name === 'mobile') {
    await column.tap()
    await expect(board.locator('[data-highlight=true]')).toHaveCount(4)
    await column.tap()
  } else {
    await column.hover()
    await expect(board.locator('[data-highlight=true]')).toHaveCount(4)
    await crossing.getByRole('button', { name: 'ряд', exact: true }).hover()
    await expect(board.locator('[data-highlight=true][data-layer=row]')).toHaveCount(4)
    await page.mouse.move(0, 0)
    await column.press('Tab')
    await expect(board.locator('[data-highlight=true][data-layer=row]')).toHaveCount(4)
    await page.keyboard.press('Tab')
    await expect(board.locator('[data-highlight=true]')).toHaveCount(1)
    await expect(board.locator('[data-target=true]')).toHaveAttribute('data-highlight', 'true')
  }

  await crossing.getByRole('button', { name: '2', exact: true }).click()
  await expect(crossing.getByRole('status')).toContainText('Число 2 уже есть в столбце')
  await expect(board.locator('[data-witness=true]')).toHaveText('2')
  await board.evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 32))
  await capture('crossing')
  await crossing.getByRole('button', { name: '3', exact: true }).click()
  await expect(crossing.getByRole('status')).toContainText('Число 3 уже есть в ряду')
  await crossing.getByRole('button', { name: '4', exact: true }).click()
  await expect(board.locator('[data-target=true]')).toHaveText('4')

  await crossing.getByRole('button', { name: 'Развернуть сетку' }).click()
  await expect(visible).toHaveCount(16)
  const grid = (await visible.allTextContents()).map(Number)
  for (let n = 0; n < 4; n++) {
    const row = grid.slice(n * 4, n * 4 + 4)
    const col = grid.filter((_, i) => i % 4 === n)
    const box = grid.filter((_, i) => Math.floor(i / 8) * 2 + Math.floor((i % 4) / 2) === n)
    for (const group of [row, col, box]) expect(group.sort()).toEqual([1, 2, 3, 4])
  }
  await crossing.getByRole('button', { name: 'квадрате' }).click()
  await expect(board.locator('[data-highlight=true]')).toHaveCount(4)
  await board.evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 32))
  await capture('board')

  await crossing.getByRole('button', { name: 'К пересечению' }).click()
  await expect(visible).toHaveCount(7)
  await expect(board.locator('[data-target=true]')).toBeEmpty()
  await crossing.getByRole('button', { name: 'К ряду' }).click()
  await expect(visible).toHaveCount(4)
  await expect(page.getByRole('heading', { name: 'Четыре на четыре' })).toBeAttached()
  expect(errors).toEqual([])

  if (baseURL?.startsWith('https://triim.github.io/')) {
    for (const path of ['docs/ART_DIRECTION.md', 'src/App.tsx', 'package.json', '.git/config', '.env']) {
      expect((await request.get(path)).status()).toBe(404)
    }
  }
})

test('reduced motion keeps the same reveal controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await page.getByRole('button', { name: 'Открыть столбец' }).click()
  const axis = page.locator('.axis-column')
  await expect(axis).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('.cross-tile[data-visible=true]')).toHaveCount(7)
  await page.getByRole('button', { name: 'Развернуть сетку' }).click()
  await expect(page.locator('.cross-tile[data-visible=true]')).toHaveCount(16)
})

test('the prologue plays through a first Sudoku, print history and two completions', async ({ page }, info) => {
  const dir = process.env.ARTIFACT_DIR || 'artifacts/phase03s'
  await mkdir(dir, { recursive: true })
  const capture = (name: string) => page.screenshot({ path: `${dir}/${info.project.name}-${name}.png`, animations: 'disabled' })
  await page.goto('./')

  const first = page.locator('.first-practice')
  const board = first.locator('.reader-board')
  await board.getByRole('button').first().press('ArrowRight')
  await expect(board.locator('[data-cell="1"]')).toBeFocused()
  await board.locator('[data-cell="2"]').click()
  await first.getByRole('button', { name: '1', exact: true }).click()
  await expect(first.getByRole('status')).toContainText('1 уже есть')
  await expect(board.locator('[data-witness=true]')).not.toHaveCount(0)
  for (const [index, digit] of [[2, 3], [1, 2], [4, 3], [7, 2], [8, 2], [10, 4], [13, 3], [14, 2]]) {
    await board.locator(`[data-cell="${index}"]`).click()
    await first.getByRole('button', { name: String(digit), exact: true }).click()
  }
  await expect(first.getByRole('status')).toContainText('Судоку решено')
  await first.getByRole('button', { name: 'Отменить ход' }).click()
  await expect(board.locator('[data-cell="14"]')).toBeEmpty()

  await page.getByRole('button', { name: 'Заменить цифры буквами' }).click()
  await expect(page.locator('.scale-board [data-cell="0"]')).toHaveText('А')
  await page.getByRole('button', { name: 'Перейти к 9 × 9' }).click()
  await expect(page.locator('.scale-board .reader-cell')).toHaveCount(81)
  await page.getByRole('button', { name: 'Вернуться к 4 × 4' }).click()
  await expect(page.locator('.scale-board .reader-cell')).toHaveCount(16)

  const print = page.locator('.print-sheet')
  const simulateReading = async (step: number) => {
    await page.locator(`.print-step[data-edition="${step}"] h3`).evaluate(element =>
      window.scrollBy(0, element.getBoundingClientRect().top - window.innerHeight * .39))
    await expect(print).toHaveAttribute('data-print', String(step))
  }
  await simulateReading(0)
  await capture('number-place')
  await simulateReading(1)
  const mask = (await print.locator('.reader-cell').allTextContents()).map(Boolean)
  expect(mask).toEqual(mask.slice().reverse())
  const pair = page.getByRole('button', { name: 'пару клеток' })
  if (info.project.name === 'mobile') await pair.tap()
  else await pair.hover()
  await expect(print.locator('[data-lit=true]')).toHaveCount(2)
  await page.getByRole('button', { name: 'Повернуть сетку на 180°' }).click()
  await expect(print.locator('.print-board')).toHaveAttribute('data-turned', 'true')
  await capture('nikoli')
  await simulateReading(2)
  await capture('the-times')
  await simulateReading(1)
  await expect(print.locator('.print-board')).toHaveAttribute('data-turned', 'true')

  const clues = page.locator('.few-clues')
  await expect(clues.locator('[data-given=true]')).toHaveCount(17)
  await clues.getByRole('button', { name: 'Показать решение' }).click()
  const read = () => clues.locator('.reader-cell').allTextContents()
  const original = await read()
  expect(original.filter(Boolean)).toHaveLength(81)
  await clues.getByRole('button', { name: 'Убрать единицу' }).click()
  await expect(clues.locator('[data-given=true]')).toHaveCount(16)
  await expect(clues.locator('[data-cell="7"]')).toBeEmpty()
  await clues.getByRole('button', { name: 'Другое заполнение' }).click()
  const other = await read()
  expect(other.filter(Boolean)).toHaveLength(81)
  expect(other[7]).toBe('7')
  const differenceCount = original.filter((value, i) => value !== other[i]).length
  expect(differenceCount).toBeGreaterThan(1)
  await expect(clues.locator('[data-lit=true]')).toHaveCount(differenceCount)
  await clues.locator('.clue-board').evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 30))
  await capture('sixteen-clues')
  await clues.getByRole('button', { name: 'Первое заполнение' }).click()
  await expect(clues.locator('[data-lit=true]')).toHaveCount(differenceCount)
  expect(await read()).toEqual(original)
  await clues.getByRole('button', { name: 'Вернуть единицу' }).click()
  await expect(clues.locator('[data-given=true]')).toHaveCount(17)
})

test('negative space goes from exclusions to two singles and a complete puzzle', async ({ page }, info) => {
  const dir = process.env.ARTIFACT_DIR || 'artifacts/phase03s'
  await mkdir(dir, { recursive: true })
  const capture = (name: string) => page.screenshot({ path: `${dir}/${info.project.name}-${name}.png`, animations: 'disabled' })
  await page.goto('./')

  const chapter = page.locator('#negative-space')
  await expect(chapter).toHaveText('間')
  await chapter.evaluate(element => element.scrollIntoView())
  await expect(chapter).toBeInViewport({ ratio: .99 })
  await capture('ma')

  const cell = page.locator('.cell-study')
  await cell.getByRole('button', { name: 'Проверить ряд' }).click()
  await expect(cell.locator('.candidate[data-excluded=true]')).toHaveCount(6)
  await cell.getByRole('button', { name: 'Проверить столбец' }).click()
  await expect(cell.locator('.candidate[data-excluded=true]')).toHaveCount(7)
  await cell.getByRole('button', { name: 'Проверить квадрат' }).click()
  await expect(cell.locator('.candidate[data-excluded=true]')).toHaveCount(8)
  await cell.getByRole('button', { name: 'Почему исключено число 3' }).click()
  await expect(cell.locator('[data-witness=true]')).toHaveText('3')
  await expect(cell.getByRole('status')).toContainText('в квадрате')
  await cell.locator('.reader-board').evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 30))
  await capture('candidates')
  await cell.getByRole('button', { name: 'Вписать 4' }).click()
  await expect(cell.locator('[data-cell="40"]')).toHaveText('4')
  await expect(cell.locator('[data-changed=true]')).not.toHaveCount(0)
  await expect(cell.getByText('Naked Single')).toBeVisible()
  await cell.getByRole('button', { name: 'Убрать четвёрку' }).click()
  await cell.getByRole('button', { name: 'На шаг назад' }).click()
  await expect(cell.locator('.candidate[data-excluded=true]')).toHaveCount(7)

  const digit = page.locator('.digit-study')
  await digit.getByRole('button', { name: 'Проследить единицу' }).click()
  await expect(digit.locator('.reader-mark').filter({ hasText: /^1$/ })).toHaveCount(1)
  await digit.locator('[data-cell="27"]').click()
  await expect(digit.getByRole('status')).toContainText('Единица уже есть')
  await digit.locator('.reader-board').evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 30))
  await capture('hidden-single')
  await digit.locator('[data-cell="32"]').click()
  await expect(digit.getByText('Hidden Single')).toBeVisible()
  await digit.getByRole('button', { name: 'Убрать единицу' }).click()
  await expect(digit.locator('[data-cell="32"] .reader-mark')).toHaveText('1')

  const practice = page.locator('.last-practice')
  await practice.locator('[data-cell="0"]').click()
  await practice.getByRole('button', { name: 'Возможные числа' }).click()
  await expect(practice.getByText('Кандидаты: 1, 4.')).toBeVisible()
  await practice.getByRole('button', { name: '4', exact: true }).click()
  await expect(practice.getByRole('status')).toContainText('для 1 не останется места')
  await practice.getByRole('button', { name: '1', exact: true }).click()
  await expect(practice.getByRole('status')).toContainText('только сюда')
  await practice.getByRole('button', { name: 'Отменить ход' }).click()
  await expect(practice.locator('[data-cell="0"]')).toBeEmpty()
  for (const [index, number] of [[0, 1], [3, 4], [5, 4], [7, 2], [10, 4], [11, 3], [12, 4], [13, 3], [14, 2], [15, 1]]) {
    await practice.locator(`[data-cell="${index}"]`).click()
    await practice.getByRole('button', { name: String(number), exact: true }).click()
  }
  await expect(practice.getByRole('status')).toContainText('Судоку решено')
  await capture('practice-complete')
  await practice.getByRole('button', { name: 'Начать заново' }).click()
  await expect(practice.locator('[data-cell="0"]')).toBeEmpty()
  const next = page.locator('#borrowed-scenery')
  await next.evaluate(element => element.scrollIntoView())
  await expect(next).toHaveText('借景')
  await expect(next).toBeInViewport({ ratio: .99 })
  await capture('shakkei')
})
