export const migratedRoutes = ['/', '/services', '/our-story']

// Leave unmigrated detail links on the published website while pages are
// built one at a time. The hash and original route are kept intact.
export function destinationFor(href) {
  const path = href.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  return migratedRoutes.includes(path) ? href : new URL(href, 'https://www.vitamin-d.in').href
}
