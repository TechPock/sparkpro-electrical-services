import { test, expect } from '@playwright/test'

/**
 * QA regression tests for the review feedback (items 1, 2, 3, 5, 6).
 * Each test asserts the behaviour the reviewer asked for.
 */

test.describe('404 page (feedback item 1)', () => {
  test('both CTA buttons are visible immediately, with no scrolling', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')

    const home = page.getByRole('link', { name: /back to homepage/i })
    const services = page.getByRole('link', { name: /browse services/i })

    await expect(home).toBeVisible()
    await expect(services).toBeVisible()

    // Opacity 1 means the reveal animation is not holding them back
    await expect(home).toHaveCSS('opacity', '1')
    await expect(services).toHaveCSS('opacity', '1')

    // Both sit inside the first viewport, so they need no scrolling
    for (const button of [home, services]) {
      const box = await button.boundingBox()
      const viewport = page.viewportSize()
      expect(box.y + box.height).toBeLessThanOrEqual(viewport.height)
    }
  })

  test('buttons navigate correctly', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await page.getByRole('link', { name: /browse services/i }).click()
    await expect(page).toHaveURL(/\/services$/)
  })
})

test.describe('Contact form is a frontend demo only (feedback items 2 and 3)', () => {
  test('submitting makes no network request and shows one consistent demo message', async ({ page }) => {
    const posts = []
    page.on('request', (request) => {
      if (request.method() === 'POST') posts.push(request.url())
    })

    await page.goto('/contact')

    // The visible disclosure is present before submitting
    await expect(page.getByText(/nothing is sent, stored or emailed/i)).toBeVisible()

    await page.getByLabel('Full Name').fill('Ayesha Nadeem')
    await page.getByLabel('Email Address').fill('ayesha@example.com')
    await page.getByLabel('Phone Number').fill('0161 000 0000')
    await page.getByLabel('Service Required').selectOption({ index: 1 })
    await page.getByLabel('Postcode').fill('M1 1AA')
    await page.getByLabel('Message').fill('Two sockets in the kitchen need replacing.')
    await page.locator('#privacy').check()
    await page.getByRole('button', { name: /submit enquiry/i }).click()

    await expect(page.getByRole('heading', { name: /demo confirmation/i })).toBeVisible({ timeout: 15_000 })

    // One consistent message: not sent, stored or emailed
    await expect(page.getByText(/not.*sent, stored or\s+emailed anywhere/i)).toBeVisible()

    // No live-delivery wording anywhere on the page
    await expect(page.getByText(/reply-to address|business inbox|email delivery endpoint/i)).toHaveCount(0)

    // Nothing was actually transmitted
    expect(posts).toEqual([])
  })
})

test.describe('No React Router future-flag warnings (feedback item 5)', () => {
  test('console is clean on a full navigation round trip', async ({ page }) => {
    const warnings = []
    page.on('console', (message) => {
      const text = message.text()
      if (/v7_startTransition|v7_relativeSplatPath|React Router Future Flag/i.test(text)) {
        warnings.push(text)
      }
    })

    await page.goto('/')
    await page.getByRole('link', { name: 'Services', exact: true }).first().click()
    await expect(page).toHaveURL(/\/services$/)
    await page.getByRole('link', { name: 'Contact', exact: true }).first().click()
    await expect(page).toHaveURL(/\/contact$/)
    await page.goBack()

    expect(warnings).toEqual([])
  })
})

test.describe('Mobile drawer accessibility (feedback item 6)', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('is a modal dialog, traps focus, closes on Escape and restores focus', async ({ page }) => {
    await page.goto('/')

    const trigger = page.getByRole('button', { name: /open menu/i })
    await expect(trigger).toBeVisible()
    await trigger.click()

    const drawer = page.locator('#mobile-navigation')
    await expect(drawer).toHaveAttribute('role', 'dialog')
    await expect(drawer).toHaveAttribute('aria-modal', 'true')

    // Focus moves into the drawer on open
    const focusInside = await page.evaluate(() => {
      const drawerEl = document.getElementById('mobile-navigation')
      return drawerEl.contains(document.activeElement)
    })
    expect(focusInside).toBe(true)

    // Tab many times; focus must stay inside the drawer
    for (let i = 0; i < 14; i += 1) {
      await page.keyboard.press('Tab')
      const stillInside = await page.evaluate(() => {
        const drawerEl = document.getElementById('mobile-navigation')
        return drawerEl.contains(document.activeElement)
      })
      expect(stillInside).toBe(true)
    }

    // Escape closes it and returns focus to the trigger
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused({ timeout: 5_000 })

    // Existing behaviour intact: the drawer is hidden and the page still works
    await expect(drawer).toHaveAttribute('aria-hidden', 'true')
    await trigger.click()
    await expect(drawer).toHaveAttribute('aria-hidden', 'false')
  })

  test('navigating from the drawer closes it', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /open menu/i }).click()

    const drawer = page.locator('#mobile-navigation')
    await expect(drawer).toHaveAttribute('aria-hidden', 'false')

    await drawer.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Services' }).click()
    await expect(page).toHaveURL(/\/services$/)
    await expect(drawer).toHaveAttribute('aria-hidden', 'true')
  })
})

test.describe('Mobile drawer navigation focus handoff (second review item 3)', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('no aria-hidden focus warning and focus leaves the hidden drawer', async ({ page }) => {
    const blocked = []
    page.on('console', (msg) => {
      const text = msg.text()
      if (/blocked aria-hidden/i.test(text)) blocked.push(text)
    })

    await page.goto('/')
    await page.getByRole('button', { name: /open menu/i }).click()

    const drawer = page.locator('#mobile-navigation')
    await expect(drawer).toHaveAttribute('aria-hidden', 'false')

    const link = drawer
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Services' })
    await link.click()

    await expect(page).toHaveURL(/\/services$/)
    await expect(drawer).toHaveAttribute('aria-hidden', 'true')

    // Chrome emits "Blocked aria-hidden on an element because its descendant
    // retained focus." when this handoff is missing.
    expect(blocked, `console showed: ${blocked.join(' | ')}`).toHaveLength(0)

    // Focus must be outside the drawer, and on something meaningful.
    const focusState = await page.evaluate(() => {
      const drawerEl = document.getElementById('mobile-navigation')
      const active = document.activeElement
      return {
        insideDrawer: drawerEl.contains(active),
        tag: active ? active.tagName.toLowerCase() : null,
        text: active ? (active.textContent || '').trim().slice(0, 60) : null,
        isBody: active === document.body,
      }
    })

    expect(focusState.insideDrawer).toBe(false)
    expect(focusState.isBody).toBe(false)
    expect(focusState.tag).toBe('h1')
    // The destination heading must be a real, non-empty heading.
    expect((focusState.text || '').length).toBeGreaterThan(10)
  })

  test('closing with the close button still returns focus to the trigger', async ({ page }) => {
    await page.goto('/')
    const trigger = page.getByRole('button', { name: /open menu/i })
    await trigger.click()

    // The trigger itself relabels to "Close menu" while open, so target the
    // drawer's own close control explicitly.
    const drawer = page.locator('#mobile-navigation')
    await drawer.locator('button[aria-label="Close menu"]').last().click()

    await expect(drawer).toHaveAttribute('aria-hidden', 'true')
    await expect(trigger).toBeFocused()
  })

  test('the drawer Request a Quote link also hands focus to the destination', async ({ page }) => {
    const blocked = []
    page.on('console', (msg) => {
      if (/blocked aria-hidden/i.test(msg.text())) blocked.push(msg.text())
    })

    await page.goto('/')
    await page.getByRole('button', { name: /open menu/i }).click()
    const drawer = page.locator('#mobile-navigation')
    await drawer.getByRole('link', { name: /request a quote/i }).click()

    await expect(page).toHaveURL(/\/contact$/)
    await expect(drawer).toHaveAttribute('aria-hidden', 'true')
    expect(blocked).toHaveLength(0)

    const insideDrawer = await page.evaluate(() =>
      document.getElementById('mobile-navigation').contains(document.activeElement),
    )
    expect(insideDrawer).toBe(false)
  })
})

test.describe('Hero hero spacing and overlay removal (earlier feedback round)', () => {
  test('no concept-prototype card overlays the hero image', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('Illustrative content')).toHaveCount(0)
  })

  test('hero CTAs are above the fold on first load at 1366x768', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 })
    await page.goto('/')

    for (const name of [/request a quote/i, /explore our services/i]) {
      const cta = page.getByRole('link', { name }).first()
      const box = await cta.boundingBox()
      expect(box.y + box.height).toBeLessThanOrEqual(768)
    }
  })
})
