import { test, expect } from '@playwright/test'

/**
 * SEO checks. `sitemap.xml` is generated at build time only when
 * VITE_SITE_URL is configured (feedback item 4), so it is asserted against
 * the built output rather than the dev server.
 */

test.describe('SEO metadata', () => {
  test('every indexable route has a unique title and description', async ({ page }) => {
    const routes = [
      ['/', /Electrical Services/i],
      ['/about', /About/i],
      ['/services', /Services/i],
      ['/contact', /Contact|quote/i],
      ['/privacy-policy', /Privacy/i],
    ]

    const titles = new Set()

    for (const [route, pattern] of routes) {
      await page.goto(route)
      await expect(page).toHaveTitle(pattern)
      const title = await page.title()
      expect(titles.has(title)).toBe(false)
      titles.add(title)

      const description = await page.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length ?? 0).toBeGreaterThan(50)
    }
  })

  test('no placeholder domain leaks into the page', async ({ page }) => {
    await page.goto('/')
    const html = await page.content()
    expect(html).not.toContain('example.com')
  })
})
