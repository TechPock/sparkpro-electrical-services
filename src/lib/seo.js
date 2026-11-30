/**
 * Central SEO helpers.
 *
 * The canonical base domain is NEVER hardcoded. It is read from the
 * `VITE_SITE_URL` environment variable (see .env.example) and the project
 * lead supplies the approved production domain.
 *
 * Fallback chain:
 *   1. VITE_SITE_URL            (build / deploy time)
 *   2. window.location.origin   (any environment, per-visitor)
 *   3. ""                       (server-side / no DOM — relative only)
 */
export const siteUrl = (() => {
  const configured = import.meta.env?.VITE_SITE_URL
  if (configured) return String(configured).replace(/\/+$/, '')
  return ''
})()

/** Absolute canonical URL for a route path. */
export function canonicalUrl(pathname = '/') {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const base = siteUrl || (typeof window !== 'undefined' ? window.location.origin : '')
  return `${base}${path}`
}

/** Absolute URL for an asset or page path, used for og:image. */
export function absoluteAsset(path) {
  if (!path) return undefined
  if (/^https?:\/\//i.test(path)) return path
  const base = siteUrl || (typeof window !== 'undefined' ? window.location.origin : '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
