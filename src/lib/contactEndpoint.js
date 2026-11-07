/**
 * Contact enquiry delivery.
 *
 * Two modes, selected by configuration:
 *
 *  demo (default)  No endpoint configured. Behaves exactly like Phase 1: a
 *                  simulated delay and a demo confirmation screen. Nothing is
 *                  transmitted, stored or emailed.
 *
 *  live            `VITE_CONTACT_ENDPOINT` points at a server-side handler
 *                  (see `api/contact.js`, which uses the Resend API). The API key
 *                  lives only on the server — it is never shipped to the browser.
 *
 * Enabling live mode requires the project lead's approval because it introduces
 * server-side email delivery (Phase 2 scope). See FEEDBACK-CHANGES.md.
 */

const endpoint = import.meta.env?.VITE_CONTACT_ENDPOINT || ''

export const isLiveDeliveryConfigured = Boolean(endpoint)

const DEMO_DELAY_MS = 1600

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function buildPayload(values) {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    service: values.service,
    postcode: values.postcode.trim().toUpperCase(),
    message: values.message.trim(),
    privacyAccepted: values.privacy === true,
    source: 'sparkpro-website',
    submittedAt: new Date().toISOString(),
  }
}

/**
 * @returns {Promise<{ ok: boolean, mode: 'demo'|'live', id?: string }>}
 * @throws  when live delivery is configured but the request fails
 */
export async function submitEnquiry(values, { simulateFailure = false } = {}) {
  if (!isLiveDeliveryConfigured) {
    await wait(DEMO_DELAY_MS)
    if (simulateFailure) throw new Error('Simulated submission failure')
    return { ok: true, mode: 'demo' }
  }

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildPayload(values)),
    })
  } catch {
    throw new Error('Network error — the enquiry could not be delivered.')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'The enquiry could not be delivered.')
  }

  return { ok: true, mode: 'live', id: data.id }
}
