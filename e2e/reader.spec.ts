import { expect, test } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

test('continuous reader experience, interactions, and desktop/mobile captures', async ({ page, request, baseURL }, info) => {
  test.setTimeout(180_000)
  const dir = process.env.READER_ARTIFACT_DIR || 'artifacts/phase03'
  await mkdir(dir, { recursive: true })
  const prefix = `${dir}/${info.project.name}`
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('requestfailed', req => errors.push(req.url()))
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`) })
  let source: unknown = { local: true }
  if (baseURL?.startsWith('https://triim.github.io/')) {
    await expect.poll(async () => {
      const response = await request.get(`review.json?t=${Date.now()}`)
      return response.ok() ? (await response.json()).commit : null
    }, { timeout: 60_000 }).toBe(process.env.EXPECTED_COMMIT)
    source = await (await request.get('review.json')).json()
  }

  await page.goto('./')
  await expect(page).toHaveTitle('What a grid can tell us — Sudoku')
  await expect(page.getByRole('heading', { name: 'What a grid can tell us' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'A puzzle with no arithmetic' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'How little can choose one answer?' })).toBeAttached()
  await expect(page.getByRole('group', { name: 'Interactive four by four Sudoku' })).toBeAttached()
  await expect(page.locator('.chapter-opening').first().locator('span')).toHaveText('間')
  await expect(page.locator('.next-opening span')).toHaveText('借景')
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', info.project.use.viewport!.width)
  const fontAudit = await page.evaluate(async () => {
    await document.fonts.ready
    await document.fonts.load('400 24px "Noto Sans JP"')
    return {
    bodyFont: getComputedStyle(document.body).fontFamily,
    ordinarySize: getComputedStyle(document.querySelector('.prose')!).fontSize,
    japaneseFont: getComputedStyle(document.querySelector('.chapter-opening span')!).fontFamily,
    japaneseSize: getComputedStyle(document.querySelector('.chapter-opening span')!).fontSize,
    japaneseLoaded: document.fonts.check('400 24px "Noto Sans JP"'),
  }})
  expect(fontAudit.bodyFont).toContain('DM Sans')
  expect(fontAudit.japaneseFont).toContain('Noto Sans JP')
  expect(fontAudit.japaneseLoaded).toBe(true)
  expect(fontAudit.ordinarySize).toBe(info.project.use.viewport!.width === 390 ? '19px' : '20px')
  const undersized = await page.evaluate(() => Array.from(document.querySelectorAll('p,button,a,h1,h2,h3,.sudoku-cell,.mini-cell'))
    .filter(element => Number.parseFloat(getComputedStyle(element).fontSize) < 18)
    .map(element => ({ text: element.textContent?.trim(), size: getComputedStyle(element).fontSize })))
  expect(undersized).toEqual([])
  await page.screenshot({ path: `${prefix}-opening.png` })
  await page.screenshot({ path: `${prefix}-full.png`, fullPage: true })

  await page.getByRole('link', { name: 'Begin' }).click()
  const mini = page.getByRole('group', { name: 'Interactive four by four Sudoku' })
  await mini.getByRole('button', { name: /Row 1, column 2/ }).click()
  await page.locator('.symbol-buttons button').nth(3).click()
  await expect(page.locator('.mini-scene .live-note')).toContainText('already appears')
  await page.getByRole('button', { name: 'Start over' }).click()
  await mini.getByRole('button', { name: /Row 1, column 2/ }).click()
  await page.locator('.symbol-buttons button').nth(1).click()
  await expect(page.locator('.mini-scene .live-note')).toContainText('This placement fits')

  await page.getByRole('button', { name: 'Clues', exact: true }).scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${prefix}-seventeen-clues.png` })
  await page.getByRole('button', { name: 'One completion' }).click()
  await page.screenshot({ path: `${prefix}-unique-completion.png` })
  await page.getByRole('button', { name: 'After removing r1c8' }).scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${prefix}-prologue-history.png` })
  await page.getByRole('button', { name: 'After removing r1c8' }).click()
  await expect(page.getByRole('img', { name: /alternative after removing/ })).toBeVisible()
  await page.screenshot({ path: `${prefix}-sixteen-clue.png` })

  await page.getByRole('button', { name: 'Inspect the constraints' }).scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Inspect the constraints' }).click()
  await page.getByRole('button', { name: '1 ruled out; inspect a peer witness' }).click()
  await expect(page.locator('.single-section .live-note')).toContainText('r5c9')
  await expect(page.locator('.single-section .focus-cell')).toHaveCount(2)
  await page.getByRole('button', { name: 'Place 4 at r5c5' }).click()
  await expect(page.locator('.single-section').getByText('r5c5 = 4.', { exact: false })).toBeVisible()
  await page.screenshot({ path: `${prefix}-naked-single.png` })

  await page.getByRole('button', { name: 'Show every location for 1' }).scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Show every location for 1' }).click()
  await expect(page.locator('.location-yes')).toHaveCount(1)
  await page.getByRole('button', { name: 'Place 1 at r4c6' }).click()
  await page.screenshot({ path: `${prefix}-hidden-single.png` })

  await page.locator('.chapter-opening').first().scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${prefix}-chapter-ma.png` })

  await page.getByRole('heading', { name: 'Make a case for one move.' }).scrollIntoViewIfNeeded()
  const practice = page.getByRole('group', { name: 'Fresh Sudoku practice grid' })
  await practice.getByRole('button').nth(53).click()
  await expect(page.locator('.practice-controls h3')).toContainText('r6c9')
  await page.locator('.practice-digits').getByRole('button', { name: '9', exact: true }).click()
  await expect(page.locator('.practice-controls .live-note')).toContainText('5 has only one possible location in row 6')
  await page.locator('.practice-digits').getByRole('button', { name: '5', exact: true }).click()
  await expect(page.locator('.practice-controls .live-note')).toContainText('r6c9 = 5')
  await page.getByRole('button', { name: 'Continue inspecting' }).click()
  await practice.getByRole('button').nth(50).click()
  await expect(page.locator('.practice-controls h3')).toContainText('r6c6')
  await page.getByRole('button', { name: '8', exact: true }).last().click()
  await expect(page.locator('.practice-controls .live-note')).toContainText('r6c6 = 8')
  await page.screenshot({ path: `${prefix}-independent-application.png` })
  await page.locator('.next-opening').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${prefix}-chapter-shakkei.png` })

  // Record a short, uninterrupted native scroll through the complete longread.
  const recordingPage = await page.context().newPage()
  await recordingPage.goto(baseURL ?? 'http://127.0.0.1:4173/sudoku_explorables/')
  const scrollDistance = await recordingPage.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)
  const frames = 32
  for (let frame = 0; frame < frames; frame++) {
    await recordingPage.evaluate(({ frame, frames, scrollDistance }) => window.scrollTo(0, Math.round(scrollDistance * frame / (frames - 1))), { frame, frames, scrollDistance })
    await recordingPage.screenshot({ path: `${dir}/${info.project.name}-scroll-${String(frame).padStart(4, '0')}.png` })
  }
  await recordingPage.close()

  await writeFile(`${prefix}-review.json`, JSON.stringify({ source, url: baseURL, viewport: info.project.use.viewport, capturedAt: new Date().toISOString(), fontAudit, errors }, null, 2))
  expect(errors).toEqual([])
})

test('public deployment does not serve internal files', async ({ request, baseURL }) => {
  test.skip(!baseURL?.startsWith('https://triim.github.io/'), 'Production-only: Vite dev has a general HTML fallback')
  for (const path of ['docs/DECISIONS.md', 'AGENTS.md', 'package.json', '.env', '.git/config', 'src/main.tsx', 'experiments/grid-smoke/']) {
    expect((await request.get(path)).status(), path).toBe(404)
  }
})
