import { expect, test } from '@playwright/test'

test('the root redirects to English', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('home shows the headline, the splits and the experience', async ({ page }) => {
  await page.goto('/en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('on-sale day')
  await expect(page.locator('.split')).toHaveCount(4)
  await expect(page.getByRole('heading', { name: /Globant/ })).toBeVisible()
})

test('language switch keeps you on the same page', async ({ page }) => {
  await page.goto('/en/doit')
  await page.getByRole('link', { name: 'Español' }).click()
  await expect(page).toHaveURL(/\/es\/doit$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
})

test('the case study is reachable from home', async ({ page }) => {
  await page.goto('/en')
  await page.getByRole('link', { name: /Read the case study/ }).click()
  await expect(page).toHaveURL(/\/en\/doit$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Doit')
})

for (const path of ['/en', '/es', '/en/doit', '/es/doit']) {
  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test(`${path} loads every image`, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight)
      await Promise.all(Array.from(document.images, (img) => img.decode().catch(() => undefined)))
    })
    const broken = await page.evaluate(() => Array.from(document.images).filter((img) => img.naturalWidth === 0).map((img) => img.src))
    expect(broken).toEqual([])
  })
}

test('unknown languages return 404', async ({ page }) => {
  const response = await page.goto('/fr')
  expect(response?.status()).toBe(404)
})
