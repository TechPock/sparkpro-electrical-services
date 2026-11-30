import { test, expect } from '@playwright/test'

/**
 * Route smoke tests.
 *
 * Covers the 11 indexable routes from `seo/routes.json` plus the catch-all 404
 * route. The 404 catch-all is asserted with `page.goto`'s own response, not a
 * 4xx status, because the dev server serves the SPA shell for unknown paths.
 */

const routes = [
  '/',
  '/about',
  '/services',
  '/services/electrical-installation',
  '/services/electrical-repairs',
  '/services/lighting-installation',
  '/services/fuse-board-upgrades',
  '/services/electrical-inspection-testing',
  '/services/emergency-electrical-services',
  '/contact',
  '/privacy-policy',
]

const viewports = [
  { name: 'Desktop 1366x768', width: 1366, height: 768 },
  { name: 'Desktop 1440x900', width: 1440, height: 900 },
  { name: 'Desktop 1920x1080', width: 1920, height: 1080 },
  { name: 'Desktop 1280x720', width: 1280, height: 720 },
]

for (const route of routes) {
  for (const viewport of viewports) {
    test(`${route} - ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      })

      const response = await page.goto(route)

      expect(response).not.toBeNull()
      expect(response.status()).toBeLessThan(400)

      await expect(page.locator('body')).toBeVisible()
    })
  }
}

test('unknown URL renders the 404 page', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
  await expect(page).toHaveTitle(/Page Not Found/)
})
