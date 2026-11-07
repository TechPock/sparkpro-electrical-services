import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonicalUrl, absoluteAsset } from '../lib/seo'

const setMetaTag = (attribute, key, content) => {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

const setLinkTag = (rel, href) => {
  if (!href) return
  let tag = document.head.querySelector(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/**
 * Applies per-page title, description, canonical URL and Open Graph tags.
 *
 * - canonical and og:url are regenerated on every route change
 * - the base domain comes from VITE_SITE_URL (never hardcoded)
 */
export default function useDocumentMeta({ title, description, image, type = 'website', path, noindex = false }) {
  const location = useLocation()
  const routePath = path ?? location.pathname

  useEffect(() => {
    if (title) {
      document.title = title
      setMetaTag('property', 'og:title', title)
      setMetaTag('name', 'twitter:title', title)
    }
    if (description) {
      setMetaTag('name', 'description', description)
      setMetaTag('property', 'og:description', description)
      setMetaTag('name', 'twitter:description', description)
    }

    // Canonical + og:url follow the current route
    const canonical = canonicalUrl(routePath)
    if (canonical) {
      setLinkTag('canonical', canonical)
      setMetaTag('property', 'og:url', canonical)
    }

    if (image) {
      const absolute = absoluteAsset(image)
      setMetaTag('property', 'og:image', absolute)
      setMetaTag('name', 'twitter:image', absolute)
    }
    setMetaTag('property', 'og:type', type)
    setMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
  }, [title, description, image, type, routePath, noindex])
}
