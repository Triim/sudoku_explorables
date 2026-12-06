import { expect, test } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

test('direct navigation, grid interaction, and responsive review', async ({ page, request, baseURL }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('requestfailed', (request) => errors.push(request.url()))
  page.on('response', (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`) })
  const artifactDir = process.env.ARTIFACT_DIR || 'artifacts/phase02a'
  await mkdir(artifactDir, { recursive: true })
  if (baseURL?.startsWith('https://triim.github.io/')) {
    if (process.env.EXPECTED_COMMIT) {
      await expect.poll(async () => {
        const response = await request.get(`review.json?t=${Date.now()}`)
        return response.ok() ? (await response.json()).commit : null
      }, { timeout: 60_000 }).toBe(process.env.EXPECTED_COMMIT)
    }
    const metadata = await request.get('review.json')
    expect(metadata.ok()).toBe(true)
    await writeFile(`${artifactDir}/${testInfo.project.name}-review.json`, JSON.stringify({
      source: await metadata.json(), url: baseURL, viewport: testInfo.project.use.viewport,
      capturedAt: new Date().toISOString(),
    }, null, 2))
  }

  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Preview laboratory', exact: true })).toBeVisible()
  await page.screenshot({ path: `${artifactDir}/${testInfo.project.name}-index.png`, fullPage: true })
  await page.getByRole('link', { name: 'Interactive grid' }).click()
  await expect(page).toHaveURL(/\/experiments\/grid-smoke\/$/)
  await page.reload() // Verify a fresh request to the experiment URL, not just client navigation.
  await expect(page.locator('[data-cell]')).toHaveCount(81)
  await expect(page.locator('.grid-lines')).toBeVisible()
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', testInfo.project.use.viewport!.width)

  await page.locator('[data-cell="0"]').click()
  await page.getByRole('button', { name: '1', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Conflict: 2 cells')
  await expect(page.locator('[data-cell="7"]')).toHaveAccessibleName(/given, conflict/)
  await page.getByRole('button', { name: 'Clear cell', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('No repeated digits')
  await page.locator('[data-cell="7"]').click()
  await page.keyboard.press('9')
  await expect(page.locator('[data-cell="7"]')).toHaveText('1')
  await expect(page.getByRole('button', { name: '9', exact: true })).toBeDisabled()

  await page.locator('[data-cell="0"]').click()
  await page.keyboard.press('6')
  await expect(page.locator('[data-cell="0"]')).toHaveText('6')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('[data-cell="1"]')).toBeFocused()
  await page.keyboard.press('7')
  await page.keyboard.press('Delete')
  await expect(page.locator('[data-cell="1"]')).toHaveText('')
  await page.getByRole('button', { name: 'Reset grid' }).click()
  await expect(page.locator('[data-cell="0"]')).toHaveText('')
  await expect(page.locator('[data-cell="7"]')).toHaveText('1')
  await page.screenshot({ path: `${artifactDir}/${testInfo.project.name}-grid.png`, fullPage: true })
  await page.screenshot({ path: `${artifactDir}/${testInfo.project.name}-viewport.png` })
  expect(errors).toEqual([])
})

test('public deployment does not serve internal files', async ({ request, baseURL }) => {
  test.skip(!baseURL?.startsWith('https://triim.github.io/'), 'Production-only: Vite dev has a general HTML fallback')
  for (const path of ['docs/DECISIONS.md', 'AGENTS.md', 'package.json', '.env', '.git/config', 'src/main.tsx']) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(404)
  }
})
