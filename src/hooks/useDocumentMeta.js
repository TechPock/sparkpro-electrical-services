import { useEffect } from 'react'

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

/**
 * Applies per-page title, description and Open Graph tags.
 */
export default function useDocumentMeta({ title, description, image, type = 'website' }) {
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
    if (image) {
      setMetaTag('property', 'og:image', image)
      setMetaTag('name', 'twitter:image', image)
    }
    setMetaTag('property', 'og:type', type)
  }, [title, description, image, type])
}
