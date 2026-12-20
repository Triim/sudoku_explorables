import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

test('the opening teaches one deduction from row to square', async ({ page, request, baseURL }, info) => {
  const dir = process.env.ARTIFACT_DIR || 'artifacts/phase03r'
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
  expect(await page.locator('p, button, a, .tile').evaluateAll(elements =>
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
  const chapter = page.locator('#walk')
  await expect(chapter).toHaveText('間')
  await expect(chapter).toBeInViewport({ ratio: .99 })
  await page.evaluate(() => document.fonts.ready)
  await capture('chapter')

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
  await expect(page.getByRole('heading', { name: 'Три правила судоку' })).toBeAttached()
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
