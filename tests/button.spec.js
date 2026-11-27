import { test, expect } from '@playwright/test'

/**
 * Button component regression tests (feedback item 4).
 *
 * The component is exercised through rendered pages: the header CTA, the 404
 * CTAs and the contact form submit button all go through `<Button>`.
 */

async function fillContactForm(page) {
  await page.getByLabel('Full Name').fill('Ayesha Nadeem')
  await page.getByLabel('Email Address').fill('ayesha@example.com')
  await page.getByLabel('Phone Number').fill('0161 496 0000')
  await page.getByLabel('Service Required').selectOption({ index: 1 })
  await page.getByLabel('Postcode').fill('M1 2AB')
  await page.getByLabel('Message').fill('Two sockets in the kitchen need replacing.')
  await page.locator('#privacy').check()
}

test.describe('Button component (feedback item 4)', () => {
  test('keeps caller type="submit" instead of forcing type="button"', async ({ page }) => {
    await page.goto('/contact')
    const submit = page.getByRole('button', { name: /submit enquiry/i })
    await expect(submit).toHaveAttribute('type', 'submit')
  })

  test('computed base classes survive the caller className', async ({ page }) => {
    await page.goto('/404-does-not-exist')
    // Both 404 CTAs are Button-rendered links and must keep the component's
    // own base classes: a caller className can only append, never replace.
    for (const name of [/back to homepage/i, /browse services/i]) {
      const link = page.getByRole('link', { name })
      const cls = await link.getAttribute('class')
      expect(cls).toContain('inline-flex')
      expect(cls).toContain('items-center')
      expect(cls).toContain('justify-center')
    }
  })

  test('no native disabled attribute leaks onto links or anchors', async ({ page }) => {
    await page.goto('/')
    const cta = page.getByRole('link', { name: /request a quote/i }).first()
    await expect(cta).not.toHaveAttribute('disabled', /.*/)
    await expect(cta).not.toHaveAttribute('aria-disabled', 'true')
    await expect(cta).not.toHaveAttribute('aria-busy', 'true')
    await expect(cta).toHaveAttribute('href', '/contact')
  })

  test('enabled link navigates normally', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /request a quote/i }).first().click()
    await expect(page).toHaveURL(/\/contact$/)
  })

  test('loading submit button is disabled, aria-busy and non-reactivatable', async ({ page }) => {
    await page.goto('/contact')
    await fillContactForm(page)

    await page.getByRole('button', { name: /submit enquiry/i }).click()

    // While the demo submission is in flight the control must be a genuinely
    // disabled native button that reports aria-busy.
    const busy = page.locator('button[type="submit"]')
    await expect(busy).toBeDisabled()
    await expect(busy).toHaveAttribute('aria-busy', 'true')
    await expect(busy).toHaveAttribute('aria-disabled', 'true')
    await expect(page.getByText(/sending enquiry/i).first()).toBeVisible()

    // Nothing may re-enable it while loading.
    await busy.evaluate((el) => {
      el.disabled = false
      el.removeAttribute('disabled')
    })
    await expect(busy).toBeDisabled()

    // It settles into the single demo confirmation message.
    await expect(page.getByRole('heading', { name: /demo confirmation/i })).toBeVisible({
      timeout: 15_000,
    })
  })

  test('form still validates empty fields on submit', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('button', { name: /submit enquiry/i }).click()
    await expect(page.getByRole('heading', { name: /demo confirmation/i })).toHaveCount(0)
    const invalid = await page.locator('[aria-invalid="true"]').count()
    expect(invalid).toBeGreaterThan(0)
  })
})
