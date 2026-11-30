/**
 * Demo form submission — frontend only.
 *
 * Phase 1 has no backend, no serverless function, no database and no email
 * service. This helper simply mimics the latency of a real submission so the
 * form's loading → success states can be reviewed. Nothing is transmitted,
 * stored or emailed; there is no fetch/XMLHttpRequest anywhere in this file.
 */

const DEMO_DELAY_MS = 1400

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Resolves after a short simulated delay.
 *
 * @param {{ simulateFailure?: boolean }} options
 * @returns {Promise<{ mode: 'demo' }>}
 * @throws  when `simulateFailure` is true, so the error state can be reviewed
 */
export async function demoSubmit({ simulateFailure = false } = {}) {
  await wait(DEMO_DELAY_MS)
  if (simulateFailure) throw new Error('Simulated submission failure')
  return { mode: 'demo' }
}
