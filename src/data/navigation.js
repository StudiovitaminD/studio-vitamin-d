export const primaryLinks = [
  { label: 'work', href: '/case-study' },
  { label: 'services', href: '/services' },
  { label: 'our story', href: '/our-story' },
]

export const mobileLinks = [
  ...primaryLinks,
  { label: 'events', href: '/events' },
  { label: 'blog', href: '/blogs' },
  { label: 'careers', href: '/careers' },
  { label: 'contact', href: '/contact' },
]

export const footerLinks = [
  [{ label: 'home', href: '/' }, ...primaryLinks],
  mobileLinks.slice(primaryLinks.length),
]
