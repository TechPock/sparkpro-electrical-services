/**
 * POST /api/contact — server-side enquiry delivery via the Resend API.
 *
 * This file runs on the server (Vercel Serverless Function), never in the
 * browser, so the Resend API key is never exposed to visitors.
 *
 * Environment variables (server-side only, NOT prefixed with VITE_):
 *   RESEND_API_KEY     required — from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL   required — inbox that receives enquiries
 *   CONTACT_FROM_EMAIL required — verified sender, e.g. "SparkPro <enquiries@your-domain>"
 *
 * Until RESEND_API_KEY is set the handler returns 501 and the frontend keeps
 * using its Phase 1 demo behaviour.
 *
 * NOTE: enabling this endpoint is a scope decision for the project lead —
 * Phase 1 was specified as frontend-only.
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails'

const MAX_LENGTHS = {
  fullName: 120,
  email: 180,
  phone: 40,
  service: 80,
  postcode: 12,
  message: 4000,
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

function validate(body) {
  const errors = []

  if (!body || typeof body !== 'object') return ['Invalid request body.']

  for (const [field, max] of Object.entries(MAX_LENGTHS)) {
    const value = body[field]
    if (typeof value !== 'string' || !value.trim()) {
      errors.push(`${field} is required.`)
    } else if (value.length > max) {
      errors.push(`${field} is too long.`)
    }
  }

  if (typeof body.email === 'string' && body.email.trim() && !emailPattern.test(body.email.trim())) {
    errors.push('A valid email address is required.')
  }
  if (body.privacyAccepted !== true) {
    errors.push('Privacy acknowledgement is required.')
  }

  return errors
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildHtml(body) {
  const rows = [
    ['Name', body.fullName],
    ['Email', body.email],
    ['Phone', body.phone],
    ['Service', body.service],
    ['Postcode', body.postcode],
    ['Message', body.message],
    ['Submitted', body.submittedAt || new Date().toISOString()],
  ]

  return `
    <h2 style="font-family:system-ui,sans-serif;color:#10243A">New website enquiry</h2>
    <table cellpadding="8" cellspacing="0" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="border:1px solid #E4EBF2;font-weight:600;color:#10243A">${label}</td>` +
            `<td style="border:1px solid #E4EBF2;color:#202A35">${escapeHtml(value).replace(/\n/g, '<br>')}</td></tr>`,
        )
        .join('')}
    </table>
    <p style="font-family:system-ui,sans-serif;font-size:12px;color:#5C7B9D">
      Sent from the SparkPro Electrical Services website (concept project prototype).
    </p>
  `.trim()
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !to || !from) {
    return response.status(501).json({
      error: 'Email delivery is not configured on this deployment.',
    })
  }

  const body = typeof request.body === 'string' ? JSON.parse(request.body || '{}') : request.body
  const errors = validate(body)

  if (errors.length > 0) {
    return response.status(422).json({ error: errors.join(' ') })
  }

  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: body.email,
        subject: `New enquiry — ${body.service} (${body.postcode})`,
        html: buildHtml(body),
        text: [
          `Name: ${body.fullName}`,
          `Email: ${body.email}`,
          `Phone: ${body.phone}`,
          `Service: ${body.service}`,
          `Postcode: ${body.postcode}`,
          '',
          body.message,
        ].join('\n'),
      }),
    })

    const result = await resendResponse.json().catch(() => ({}))

    if (!resendResponse.ok) {
      return response.status(resendResponse.status).json({
        error: result.message || 'The email provider rejected the request.',
      })
    }

    return response.status(200).json({ id: result.id, ok: true })
  } catch {
    return response.status(502).json({ error: 'Could not reach the email provider.' })
  }
}
