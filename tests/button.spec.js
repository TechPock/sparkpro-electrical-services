import { test, expect } from '@playwright/test'

/**
 * Button component regression tests.
 *
 * Two layers:
 *  A. Behaviour in the real site (the pages that actually ship).
 *  B. The component in isolation, mounted by `tests/fixtures/button-harness.html`,
 *     so prop combinations the site never renders — disabled links, loading
 *     anchors, conflicting props — can be exercised directly.
 *
 * Anything the component does while disabled/loading is asserted twice: no
 * navigation (URL unchanged) and no caller `onClick` (a flag the harness sets).
 */

const HARNESS = '/tests/fixtures/button-harness.html'

/** Reads the flag the harness's onClick handlers set. */
async function clickCount(page) {
  return page.evaluate(() => window.__buttonClicks ?? 0)
}

test.describe('Button in the shipped pages', () => {
  test('preserves a caller-provided type="submit"', async ({ page }) => {
    await page.goto('/contact')
    const submit = page.getByRole('button', { name: /submit enquiry/i })
    await expect(submit).toHaveAttribute('type', 'submit')
  })

  test('component classes survive and cannot be replaced by a caller className', async ({ page }) => {
    await page.goto('/404-does-not-exist')
    for (const name of [/back to homepage/i, /browse services/i]) {
      const cls = await page.getByRole('link', { name }).getAttribute('class')
      expect(cls).toContain('inline-flex')
      expect(cls).toContain('items-center')
      expect(cls).toContain('justify-center')
    }
  })

  test('enabled links keep their href and navigate', async ({ page }) => {
    await page.goto('/')
    const cta = page.getByRole('link', { name: /request a quote/i }).first()
    await expect(cta).toHaveAttribute('href', '/contact')
    await expect(cta).not.toHaveAttribute('aria-disabled', 'true')
    await cta.click()
    await expect(page).toHaveURL(/\/contact$/)
  })

  test('loading submit is genuinely disabled, aria-busy, and cannot be re-enabled', async ({ page }) => {
    await page.goto('/contact')
    await page.getByLabel('Full Name').fill('Ayesha Nadeem')
    await page.getByLabel('Email Address').fill('ayesha@example.com')
    await page.getByLabel('Phone Number').fill('0161 496 0000')
    await page.getByLabel('Service Required').selectOption({ index: 1 })
    await page.getByLabel('Postcode').fill('M1 2AB')
    await page.getByLabel('Message').fill('Two sockets in the kitchen need replacing.')
    await page.locator('#privacy').check()

    await page.getByRole('button', { name: /submit enquiry/i }).click()

    const submit = page.locator('button[type="submit"]')
    await expect(submit).toBeDisabled()
    await expect(submit).toHaveAttribute('aria-busy', 'true')

    // Nothing may re-enable it while the submission is in flight.
    await submit.evaluate((el) => {
      el.disabled = false
      el.removeAttribute('disabled')
    })
    await expect(submit).toBeDisabled()

    await expect(page.getByRole('heading', { name: /demo confirmation/i })).toBeVisible({
      timeout: 15_000,
    })
  })
})

test.describe('Button in isolation — disabled native button', () => {
  test('cannot be activated by mouse or keyboard', async ({ page }) => {
    await page.goto(HARNESS)
    const btn = page.locator('#btn-disabled')

    await expect(btn).toBeDisabled()
    await expect(btn).toHaveAttribute('disabled', '')
    await expect(btn).not.toHaveAttribute('aria-busy', 'true')

    await btn.click({ force: true })
    await btn.focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press(' ')
    expect(await clickCount(page)).toBe(0)
  })

  test('is not reachable with Tab', async ({ page }) => {
    await page.goto(HARNESS)
    await page.locator('#attrs').focus()
    await page.keyboard.press('Tab')
    const focusId = await page.evaluate(() => document.activeElement?.id)
    expect(focusId).not.toBe('btn-disabled')
  })
})

test.describe('Button in isolation — loading native button', () => {
  test('is disabled, reports aria-busy and ignores activation', async ({ page }) => {
    await page.goto(HARNESS)
    const btn = page.locator('#btn-loading')

    await expect(btn).toBeDisabled()
    await expect(btn).toHaveAttribute('aria-busy', 'true')

    await btn.click({ force: true })
    await btn.focus()
    await page.keyboard.press('Enter')
    expect(await clickCount(page)).toBe(0)
  })
})

test.describe('Button in isolation — conflicting props', () => {
  test('protected props cannot override disabled, aria-busy or className', async ({ page }) => {
    await page.goto(HARNESS)
    const btn = page.locator('#btn-conflict')

    // disabled/loading win over the caller's `disabled={false}`-style attempts
    await expect(btn).toBeDisabled()
    await expect(btn).toHaveAttribute('aria-busy', 'true')
    await expect(btn).toHaveAttribute('aria-disabled', 'true')

    const cls = await btn.getAttribute('class')
    expect(cls).toContain('inline-flex')
    expect(cls).toContain('rounded-full')
    // a caller className may only append
    expect(cls).toContain('caller-extra')

    await btn.click({ force: true })
    expect(await clickCount(page)).toBe(0)
  })

  test('normal native attributes are still forwarded', async ({ page }) => {
    await page.goto(HARNESS)
    const btn = page.locator('#attrs')
    await expect(btn).toHaveAttribute('id', 'attrs')
    await expect(btn).toHaveAttribute('title', 'A tooltip')
    await expect(btn).toHaveAttribute('data-role', 'forwarded')
    await expect(btn).toHaveAttribute('aria-label', 'Labelled')
  })
})

test.describe('Button in isolation — disabled React Router link', () => {
  test('cannot navigate by mouse and never runs a caller onClick', async ({ page }) => {
    await page.goto(HARNESS)
    const link = page.locator('#link-disabled')

    await expect(link).toHaveAttribute('aria-disabled', 'true')
    await expect(link).toHaveAttribute('tabindex', '-1')
    // no destination means nothing can be navigated to
    await expect(link).not.toHaveAttribute('href', /.+/)

    await link.click({ force: true })
    expect(await clickCount(page)).toBe(0)
    await expect(page).toHaveURL(/button-harness\.html$/)
  })

  test('cannot navigate by keyboard', async ({ page }) => {
    await page.goto(HARNESS)
    const link = page.locator('#link-disabled')
    await link.evaluate((el) => el.focus())
    await page.keyboard.press('Enter')
    await page.keyboard.press(' ')
    expect(await clickCount(page)).toBe(0)
    await expect(page).toHaveURL(/button-harness\.html$/)
  })

  test('a conflicting "to" prop cannot navigate a disabled link', async ({ page }) => {
    await page.goto(HARNESS)
    const link = page.locator('#link-to-override')
    await expect(link).toHaveAttribute('aria-disabled', 'true')
    await link.click({ force: true })
    expect(await clickCount(page)).toBe(0)
    await expect(page).toHaveURL(/button-harness\.html$/)
  })

  test('an enabled router link still navigates', async ({ page }) => {
    await page.goto(HARNESS)
    await page.locator('#link-enabled').click()
    await expect(page.locator('#reached')).toBeVisible()
  })
})

test.describe('Button in isolation — disabled / loading plain anchor', () => {
  test('disabled anchor cannot navigate or fire onClick', async ({ page }) => {
    await page.goto(HARNESS)
    const anchor = page.locator('#anchor-disabled')
    await expect(anchor).toHaveAttribute('aria-disabled', 'true')
    await expect(anchor).toHaveAttribute('tabindex', '-1')
    await expect(anchor).not.toHaveAttribute('href', /.+/)

    await anchor.click({ force: true })
    expect(await clickCount(page)).toBe(0)
    await expect(page).toHaveURL(/button-harness\.html$/)
  })

  test('loading anchor cannot navigate or fire onClick', async ({ page }) => {
    await page.goto(HARNESS)
    const anchor = page.locator('#anchor-loading')
    await expect(anchor).toHaveAttribute('aria-busy', 'true')
    await expect(anchor).not.toHaveAttribute('href', /.+/)

    await anchor.click({ force: true })
    await anchor.evaluate((el) => el.focus())
    await page.keyboard.press('Enter')
    expect(await clickCount(page)).toBe(0)
    await expect(page).toHaveURL(/button-harness\.html$/)
  })

  test('an enabled anchor still navigates', async ({ page }) => {
    await page.goto(HARNESS)
    await page.locator('#anchor-enabled').click()
    await expect(page).toHaveURL(/#anchor-target$/)
  })
})
