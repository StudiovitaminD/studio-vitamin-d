import { useEffect } from 'react'
import { seoMetaTags } from '../data/seo.mjs'

const managed = 'data-vd-seo'

export function applyPageSEO(seo) {
  // Keep metadata embedded by the build for a published CMS detail while
  // waiting for its live data. A confirmed missing entry can still noindex it.
  if (seo.awaitingEntry && !seo.noindex && seo.url &&
    document.head.querySelector('meta[name="vd-cms-entry"]') &&
    document.head.querySelector('link[rel="canonical"]')?.href === seo.url) return
  document.title = seo.title
  const tags = seoMetaTags(seo)
  const selectors = [...tags.map(([attribute, key]) => `meta[${attribute}="${key}"]`),
    'meta[property="og:url"]', 'meta[property="og:image"]', 'meta[name="twitter:image"]',
    'link[rel="canonical"]', 'script#vd-site-schema', 'meta[name="vd-cms-entry"]']
  for (const selector of new Set(selectors)) document.head.querySelectorAll(selector).forEach(node => node.remove())

  for (const [attribute, key, value] of tags) {
    const node = document.createElement('meta')
    node.setAttribute(attribute, key)
    node.content = value
    node.setAttribute(managed, '')
    document.head.append(node)
  }
  if (seo.url) {
    const node = document.createElement('link')
    node.rel = 'canonical'
    node.href = seo.url
    document.head.append(node)
  }
  if (seo.structuredData) {
    const node = document.createElement('script')
    node.id = 'vd-site-schema'
    node.type = 'application/ld+json'
    node.textContent = JSON.stringify(seo.structuredData)
    document.head.append(node)
  }
}

export function usePageMetadata(seo) {
  useEffect(() => { applyPageSEO(seo) }, [seo])
}
