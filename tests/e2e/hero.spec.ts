import { expect, test } from '@playwright/test'
import { loopingAnimations } from './helpers'

test.describe('hero', () => {
  test('says what the work is, by whom, with real facts', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('#top')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Jayanth Vukkisa')
    await expect(hero).toContainText('I build AI that reads the rules, watches the zone and listens through the noise.')
    await expect(hero).toContainText('Associate Data Scientist intern at AiSpry')
    await expect(hero).toContainText('Jio Institute')
  })

  test('shows target roles, current affiliations and the résumé link', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('#top')
    for (const r of ['Applied AI / ML', 'Speech AI', 'NLP', 'Generative AI']) await expect(hero.getByRole('list', { name: /Roles/ }).getByText(r, { exact: true })).toBeVisible()
    const where = hero.getByRole('list', { name: 'Where I study and work' })
    await expect(where).toContainText('PG Programme in AI & DS')
    await expect(where).toContainText('Associate Data Scientist Intern')
    await expect(where).toContainText('2.5 years of experience')
    await expect(hero.getByRole('link', { name: /^Résumé/ })).toHaveAttribute('href', /Resume\.pdf$/)
  })

  test('the two calls to action go to Projects and the Lab', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#top').getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#work')
    await expect(page.locator('#top').getByRole('link', { name: 'Open the Lab' })).toHaveAttribute('href', '#lab')
  })

  // Desktop and tablet windows, then phones (emulated as phones: mobile viewport and touch).
  const SCREENS: { width: number; height: number; phone?: boolean }[] = [
    { width: 1280, height: 720 }, { width: 1440, height: 900 }, { width: 768, height: 1024 },
    { width: 390, height: 844, phone: true }, { width: 360, height: 740, phone: true }, { width: 320, height: 568, phone: true },
  ]
  for (const { width, height, phone } of SCREENS) {
    test.describe(`${width}×${height}`, () => {
      // Reduced motion so the entrance offsets don't count; measured once the web fonts are in.
      test.use({ viewport: { width, height }, isMobile: !!phone, hasTouch: !!phone, contextOptions: { reducedMotion: 'reduce' } })
      test('headline is in the first screen and both calls to action are within one more scroll', async ({ page }) => {
        await page.goto('/')
        await page.evaluate(() => document.fonts.ready.then(() => undefined))
        const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!
        expect(h1.y + h1.height, 'name bottom').toBeLessThanOrEqual(height)
        // the portrait comes first, so the buttons sit just below the first screen on the smallest windows
        for (const el of [page.getByRole('link', { name: 'View projects' }), page.getByRole('link', { name: 'Open the Lab' })]) {
          const box = (await el.boundingBox())!
          expect(box.y + box.height, `${await el.textContent()} bottom`).toBeLessThanOrEqual(height * 2)
        }
      })
    })
  }

  test('the ecosystem figure says it is an illustration and is fully readable without motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const fig = page.locator('#top figure.eb')
    await expect(fig.locator('figcaption')).toContainText('An illustration drawn from my project descriptions. No live data and no results are shown.')
    for (const world of ['GenAI & RAG', 'Speech AI', 'Computer Vision', 'Data & SQL']) await expect(fig.getByText(world, { exact: true }).first()).toBeAttached()
    // No readable text in the hero is hidden or mid-animation (aria-hidden decoration aside).
    const hidden = await page.locator('#top figcaption *').evaluateAll(els =>
      els.filter(e => !e.closest('[aria-hidden="true"]') && e.textContent!.trim() && getComputedStyle(e).opacity !== '1').map(e => e.textContent!.trim().slice(0, 30)))
    expect(hidden).toEqual([])
    expect(await loopingAnimations(page)).toEqual([])
  })

  test('with motion allowed, the character animates and the tour moves between worlds', async ({ page }) => {
    await page.goto('/')
    const fig = page.locator('#top figure.eb')
    await fig.waitFor()
    await fig.scrollIntoViewIfNeeded()
    await expect.poll(async () => (await loopingAnimations(page)).some(a => a.name.startsWith('eb-act-'))).toBe(true)
    await expect(fig.getByRole('button', { name: 'Pause tour' })).toBeVisible()
  })
})
