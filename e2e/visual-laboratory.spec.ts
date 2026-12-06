import { expect, test } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

const variants = [
  ...['measure','margin','field'].flatMap(variant => ['en','ru'].map(lang => ({slug:'editorial', query:`variant=${variant}&lang=${lang}`, id:`editorial-${variant}-${lang}`}))),
  ...['pencil','ledger'].flatMap(variant => ['single','hidden','geometry'].map(scene => ({slug:'visual-grammar', query:`variant=${variant}&scene=${scene}`, id:`grammar-${variant}-${scene}`}))),
  ...['inline','pinned','passage'].map(variant => ({slug:'narrative', query:`variant=${variant}`, id:`narrative-${variant}`})),
  {slug:'discovery', query:'', id:'discovery'},
]

test('visual alternatives, real interactions, and review captures', async ({page, request, baseURL}, info) => {
  test.setTimeout(180_000)
  const dir = process.env.VISUAL_ARTIFACT_DIR || 'artifacts/phase02b'
  await mkdir(dir,{recursive:true})
  const prefix = `${dir}/${info.project.name}`
  const captures: {image:string,url:string,state:string}[] = []
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => {if(m.type() === 'error') errors.push(m.text())})
  page.on('requestfailed', r => errors.push(r.url()))
  page.on('response', r => {if(r.status() >= 400) errors.push(`${r.status()} ${r.url()}`)})
  let source: unknown = {local:true}
  if(baseURL?.startsWith('https:')) {
    if(process.env.EXPECTED_COMMIT) await expect.poll(async () => (await (await request.get(`review.json?t=${Date.now()}`)).json()).commit, {timeout:60_000}).toBe(process.env.EXPECTED_COMMIT)
    source = await (await request.get('review.json')).json()
  }
  const capture = async (id:string, state = 'initial', fullPage = true) => {
    const image = `${info.project.name}-${id}.png`
    await page.screenshot({path:`${dir}/${image}`, fullPage})
    captures.push({image,url:page.url(),state})
  }
  for(const item of variants) {
    await page.goto(`experiments/${item.slug}/?${item.query}`)
    await expect(page.locator('.visual-lab')).toBeVisible()
    await expect(page.locator('body')).toHaveJSProperty('scrollWidth',info.project.use.viewport!.width)
    await capture(item.id)
    if(item.slug === 'editorial') {
      await page.getByRole('button',{name:'Reveal the remaining value'}).click()
      await expect(page.locator('.derived-digit')).toHaveText('4')
      await page.getByRole('button',{name:'Restore the question'}).click()
    }
    if(item.slug === 'visual-grammar' && !item.query.includes('geometry')) {
      await page.getByRole('button',{name:'Inspect digit 5',exact:true}).click()
      await expect(page.locator('.evidence')).toContainText('excluded')
      const candidatesBefore = await page.locator('.study-cell').evaluateAll(cells => cells.map(c => c.getAttribute('aria-label')))
      await page.getByLabel('Visual filter',{exact:true}).selectOption('1')
      expect(await page.locator('.study-cell').evaluateAll(cells => cells.map(c => c.getAttribute('aria-label')))).toEqual(candidatesBefore)
      await expect(page.locator('.small-note').first()).toContainText('not eliminated')
      if(item.query.includes('single')) {
        await page.getByRole('button',{name:'Show the justified 4 at r5c5'}).click()
        await expect(page.locator('.derived-digit')).toHaveText('4')
        await expect(page.locator('.grammar-detail h3')).toHaveText('Derived 4')
        await page.getByRole('button',{name:'Undo derived 4'}).click()
      }
      await page.locator('.study-cell').nth(0).click()
      await expect(page.locator('.coordinate')).toHaveText('r1c1')
      await page.keyboard.press('Tab')
      await expect(page.locator('.study-cell').nth(1)).toBeFocused()
    }
    if(item.slug === 'visual-grammar' && item.query.includes('geometry')) {
      await page.getByRole('button',{name:'Show the consequence'}).click()
      await expect(page.locator('.logic-note')).toContainText('Exclude 7')
      await page.getByRole('button',{name:'Add an extra candidate at r2c7'}).click()
      await expect(page.locator('.logic-note')).toContainText('No displayed target')
      await capture(`${item.id}-escape`, 'broken premise')
    }
    if(item.id === 'narrative-pinned') {
      await page.locator('[data-beat="2"]').scrollIntoViewIfNeeded()
      await expect(page.locator('.pinned-stage .derived-digit')).toHaveText('4')
      await page.getByRole('button',{name:'Hold this view'}).click()
      await capture('narrative-pinned-scroll-final','scrolled to the third paragraph; held for stable capture',false)
      await page.getByRole('button',{name:'1',exact:true}).click()
      await expect(page.locator('.pinned-stage .derived-digit')).toHaveCount(0)
      await expect(page.getByRole('button',{name:'Follow scrolling'})).toBeVisible()
      await page.getByRole('button',{name:'Follow scrolling'}).click()
      await page.locator('[data-beat="0"]').scrollIntoViewIfNeeded()
      await expect(page.locator('.pinned-stage .small-note')).toContainText('the question')
      if(info.project.name === 'mobile') {
        await page.getByRole('button',{name:'Expand diagram'}).click()
        expect((await page.locator('.pinned-stage .study-board').boundingBox())!.width).toBeGreaterThan(250)
        await page.locator('.pinned-stage').scrollIntoViewIfNeeded()
        await capture('narrative-pinned-expanded', 'expanded mobile diagram', false)
        await page.getByRole('button',{name:'Compact diagram'}).click()
      }
    }
    if(item.slug === 'discovery') {
      await page.getByRole('button',{name:'Try 3',exact:true}).click()
      await expect(page.locator('.discovery-reason')).toContainText('r9c5')
      await capture('discovery-exclusion','inspected 3 and its peer witness')
      await page.getByRole('button',{name:'Place 4 and see why'}).click()
      await expect(page.locator('.derived-digit')).toHaveText('4')
      await expect(page.locator('.complete-argument')).toContainText('naked single')
      await capture('discovery-conclusion','derived 4 with complete proof')
      await page.getByRole('button',{name:'Begin again'}).click()
      await expect(page.locator('.derived-digit')).toHaveCount(0)
    }
  }
  for(const variant of ['aperture','subtraction','geometry']) {
    await page.goto(`experiments/motion/?variant=${variant}`)
    for(const [i,label] of ['Initial','Intermediate','Final'].entries()) {
      await page.getByRole('button',{name:label,exact:true}).click()
      await expect(page.getByLabel('Transformation',{exact:true})).toHaveValue(String(i*50))
      await capture(`motion-${variant}-${label.toLowerCase()}`,label)
    }
    if(variant === 'geometry') {
      await page.getByRole('button',{name:'Challenge: add an escape at r2c7'}).click()
      await expect(page.locator('.motion-caption')).toContainText('invalidates')
      await capture('motion-geometry-escape','extra base candidate, no eliminations')
    }
    await page.getByRole('button',{name:'Replay transformation'}).click()
    await expect.poll(async () => Number(await page.getByLabel('Transformation',{exact:true}).inputValue())).toBeGreaterThan(10)
    await page.getByRole('button',{name:'Pause',exact:true}).click()
    const paused = await page.getByLabel('Transformation',{exact:true}).inputValue()
    await page.waitForTimeout(100)
    await expect(page.getByLabel('Transformation',{exact:true})).toHaveValue(paused)
    await page.emulateMedia({reducedMotion:'reduce'})
    await expect(page.getByRole('button',{name:'Show final state'})).toBeVisible()
    await page.getByRole('button',{name:'Initial',exact:true}).click()
    await page.getByRole('button',{name:'Show final state'}).click()
    await expect(page.getByLabel('Transformation',{exact:true})).toHaveValue('100')
    await page.emulateMedia({reducedMotion:'no-preference'})
  }
  await writeFile(`${prefix}-review.json`,JSON.stringify({source, url:baseURL, viewport:info.project.use.viewport,capturedAt:new Date().toISOString(),captures},null,2))
  expect(errors).toEqual([])
})

test('record an uninterrupted transformation', async ({browser, baseURL, request}, info) => {
  const dir = process.env.VISUAL_ARTIFACT_DIR || 'artifacts/phase02b'
  await mkdir(dir,{recursive:true})
  if(baseURL?.startsWith('https:') && process.env.EXPECTED_COMMIT) await expect.poll(async () => (await (await request.get(`review.json?t=${Date.now()}`)).json()).commit, {timeout:60_000}).toBe(process.env.EXPECTED_COMMIT)
  const context = await browser.newContext({baseURL,viewport:info.project.use.viewport, recordVideo:{dir:`${dir}/motion-recordings`,size:info.project.use.viewport ?? undefined}})
  const page = await context.newPage()
  await page.goto('experiments/motion/?variant=geometry')
  await page.locator('.motion-study').scrollIntoViewIfNeeded()
  await page.getByRole('button',{name:'Replay transformation'}).click()
  await expect(page.getByLabel('Transformation',{exact:true})).toHaveValue('100',{timeout:10000})
  await page.getByRole('button',{name:'Challenge: add an escape at r2c7'}).click()
  await page.waitForTimeout(300)
  await context.close()
  await page.video()!.saveAs(`${dir}/${info.project.name}-motion-geometry.webm`)
})
