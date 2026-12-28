import { faqSchema } from '../pages/faq/faqData.mjs'

// Single source of truth for page metadata, used by React and the post-build SEO generator.
export const SITE_URL = 'https://www.vitamin-d.in'
export const SITE_NAME = 'Studio Vitamin D'

export const pageMetadata = {
  "/": {
    title: "Strategic Experience Design Company in Pune | Studio Vitamin D",
    description: "Studio Vitamin D is a Pune-based strategic experience design company creating digital products, brand narratives, games and immersive experiences for startups, enterprises and global brands.",
  },
  "/our-story": {
    title: "Our Story | Studio Vitamin D – Strategic Design Studio in Pune",
    description: "Meet the team behind Studio Vitamin D and discover our journey, culture and values as a strategic experience design studio in Pune.",
  },
  "/ashwin": {
    title: "Ashwin Chikerur | Studio Vitamin D",
    description: "Meet Ashwin Chikerur and explore his design journey, sketches and creative work at Studio Vitamin D.",
  },
  "/parag": {
    title: "Parag Natekar | Studio Vitamin D",
    description: "Meet Parag Natekar and explore his creative journey, art and education at Studio Vitamin D.",
  },
  "/events": {
    title: "Events & Aika Ho Aika | Studio Vitamin D",
    description: "Explore Aika Ho Aika and the events, creative programs and experiences from Studio Vitamin D.",
  },
  "/careers": {
    title: "Design Careers in Pune | Studio Vitamin D",
    description: "Explore career opportunities, studio culture and life at Studio Vitamin D, a strategic experience design studio in Pune.",
  },
  "/terms-of-use": {
    title: "Terms of Use | Studio Vitamin D",
    description: "Read the terms of use for the Studio Vitamin D website.",
  },
  "/blogs": {
    title: "Design Giri – Design Insights & Blogs | Studio Vitamin D",
    description: "Explore Studio Vitamin D’s perspectives on strategy, design, technology and creative experiences.",
  },
  "/case-study": {
    title: "Design Case Studies & Work | Studio Vitamin D",
    description: "Explore Studio Vitamin D’s work across digital product design, branding, communication and immersive experiences.",
  },
  "/services": {
    title: "UI/UX, Branding & Digital Product Design Services | Studio Vitamin D",
    description: "Explore Studio Vitamin D’s services in UI/UX design, branding, digital product design, web & app development, immersive experiences, AR/VR and gamified solutions for modern businesses.",
  },
  "/contact": {
    title: "Contact Vitamin D Studio | Strategic Design Agency in Pune – UX/UI & Branding",
    description: "Contact Studio Vitamin D in Pune for design, branding and digital product enquiries.",
  },
  "/faq": {
    title: "FAQs | UI/UX, Branding & Product Design Agency in Pune",
    description: "Explore FAQs about Studio Vitamin D’s UI/UX design, branding, product strategy, web development, and digital experiences for businesses in India and beyond.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Studio Vitamin D",
    description: "Read Studio Vitamin D’s privacy policy to understand how we collect, use, store and protect your personal information when using our website and services.",
  },
  "/design-for-digital": {
    title: "UI/UX Design, Web & App Development Services | Studio Vitamin D",
    description: "We design intuitive digital experiences through UX research, UI/UX design, design systems, websites and app development built for growth and usability.",
  },
  "/storytelling-for-brands": {
    title: "Brand Strategy, Branding & Storytelling for Brands | Studio Vitamin D",
    description: "We help brands grow through strategic storytelling, branding, communication design, packaging, motion design and campaigns that create lasting connections.",
  },
  "/immersive": {
    title: "Immersive Experiences, AR/VR & Spatial Design | Studio Vitamin D",
    description: "We design immersive experiences through AR/VR, mixed reality, digital twins, smart training and gamified environments that deepen engagement and brand impact.",
  },
  "/idea-to-product": {
    title: "From Idea to Product: MVP, UX/UI & Product Design | Studio Vitamin D",
    description: "We help founders and businesses turn ideas into products through research, product strategy, UX/UI design, MVP prototyping, testing and launch support.",
  },
}

const aliases = { '/blog': '/blogs', '/work': '/case-study' }
const servicePaths = new Set(['/design-for-digital', '/storytelling-for-brands', '/immersive', '/idea-to-product'])

export function normalizePath(path) {
  return path.replace(/\/+$/, '') || '/'
}

export function canonicalPath(path) {
  const normalized = normalizePath(path)
  if (Object.hasOwn(aliases, normalized)) return aliases[normalized]
  return normalized.replace(/^\/blog\//, '/blogs/').replace(/^\/work\//, '/case-study/')
}

export function absoluteUrl(value) {
  if (!value) return undefined
  try {
    const url = new URL(value, SITE_URL)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined
  } catch { return undefined }
}

const organization = {
  '@type': 'Organization',
  '@id': SITE_URL + '/#organization',
  name: SITE_NAME,
  url: SITE_URL + '/',
  email: 'info@vitamin-d.in',
  sameAs: [
    'https://www.instagram.com/studiovitamind/',
    'https://www.linkedin.com/company/studio-vitamin-d/',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4th Floor, Sharda Tower, Wing B, Survey 15 Erandwane',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411004',
    addressCountry: 'IN',
  },
}
const website = {
  '@type': 'WebSite',
  '@id': SITE_URL + '/#website',
  url: SITE_URL + '/',
  name: SITE_NAME,
  publisher: { '@id': organization['@id'] },
}

export function isNotFoundPath(path) {
  return ['/404', '/404.html', '/case-study/404'].includes(canonicalPath(path))
}

export const getNotFoundSEO = () => ({
  title: '404 – Page Not Found | Studio Vitamin D',
  description: 'The requested page could not be found.',
  type: 'website',
  noindex: true,
  structuredData: null,
})

export function getPageSEO(path, entry) {
  if (isNotFoundPath(path)) return getNotFoundSEO()
  const canonical = canonicalPath(path)
  const collection = /^\/(blogs|case-study)\/([^/]+)$/.exec(canonical)
  const isAdmin = canonical === '/cms'
  const isKnown = Object.hasOwn(pageMetadata, canonical)
  const isPublic = isKnown || Boolean(collection)
  if (!isPublic && !isAdmin) return getNotFoundSEO()
  const fallback = collection ? pageMetadata['/' + collection[1]] : pageMetadata['/']
  const base = isKnown ? pageMetadata[canonical] : fallback
  const hasEntry = Boolean(collection && entry?.title && entry?.status === 'Published')
  const title = isAdmin ? 'Team sign in | Studio Vitamin D' : hasEntry ? entry.title + ' | Studio Vitamin D' : base.title
  const description = isAdmin ? 'Studio Vitamin D content administration.' : hasEntry
    ? String(entry.content?.summary || entry.content?.body || base.description).replace(/\s+/g, ' ').trim().slice(0, 180)
    : base.description
  const url = isPublic ? SITE_URL + canonical : undefined
  const image = hasEntry ? absoluteUrl(entry.content?.cover) : undefined
  const noindex = !isPublic || isAdmin
  const type = hasEntry && entry.kind === 'Blog' ? 'article' : 'website'
  const graph = [organization, website]
  if (url) {
    const page = {
      '@type': hasEntry && entry.kind === 'Blog' ? 'BlogPosting' : 'WebPage',
      '@id': url + '#page',
      url,
      name: title,
      description,
      isPartOf: { '@id': website['@id'] },
      publisher: { '@id': organization['@id'] },
    }
    if (hasEntry && entry.kind === 'Blog') {
      page.headline = entry.title
      if (image) page.image = image
      // Do not fabricate author or publication dates.
      if (entry.updated && !Number.isNaN(Date.parse(entry.updated))) page.dateModified = new Date(entry.updated).toISOString()
      page.mainEntityOfPage = url
    }
    graph.push(canonical === '/faq' ? { ...page, ...faqSchema, '@context': undefined, isPartOf: page.isPartOf, publisher: page.publisher } : page)
    if (servicePaths.has(canonical)) graph.push({
      '@type': 'Service',
      '@id': url + '#service',
      name: title.split(' | ')[0],
      description,
      url,
      provider: { '@id': organization['@id'] },
    })
  }
  return { title, description, url, image, type, noindex, awaitingEntry: Boolean(collection && !hasEntry), entryResolved: hasEntry, structuredData: noindex ? null : { '@context': 'https://schema.org', '@graph': graph } }
}

export const staticRoutes = Object.keys(pageMetadata)
export const routeAliases = Object.keys(aliases)

export function seoMetaTags(seo) {
  const tags = [
    ['name', 'description', seo.description],
    ['name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow'],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:type', seo.type],
    ['property', 'og:site_name', SITE_NAME],
    ['name', 'twitter:card', seo.image ? 'summary_large_image' : 'summary'],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
  ]
  if (seo.entryResolved) tags.push(['name', 'vd-cms-entry', 'true'])
  if (seo.url) tags.push(['property', 'og:url', seo.url])
  if (seo.image) tags.push(['property', 'og:image', seo.image], ['name', 'twitter:image', seo.image])
  return tags
}
