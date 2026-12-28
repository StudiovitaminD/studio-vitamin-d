import { lazy } from 'react'

const loadPage = (load, name) => () =>
  load().then(module => ({ default: module[name] }))

export const routeLoaders = {
  '/': loadPage(
    () => import('../pages/home/HomePage.jsx'),
    'HomePage',
  ),

  '/services': loadPage(
    () => import('../pages/services/ServicesPage.jsx'),
    'ServicesPage',
  ),

  '/our-story': loadPage(
    () => import('../pages/OurStoryPage.jsx'),
    'OurStoryPage',
  ),

  '/design-for-digital': loadPage(
    () => import('../pages/service-detail/DesignForDigitalPage.jsx'),
    'DesignForDigitalPage',
  ),

  '/storytelling-for-brands': loadPage(
    () => import('../pages/service-detail/StorytellingForBrandsPage.jsx'),
    'StorytellingForBrandsPage',
  ),

  '/immersive': loadPage(
    () => import('../pages/service-detail/ImmersiveExperiencesPage.jsx'),
    'ImmersiveExperiencesPage',
  ),

  '/idea-to-product': loadPage(
    () => import('../pages/service-detail/IdeaToProductPage.jsx'),
    'IdeaToProductPage',
  ),

  '/ashwin': loadPage(
    () => import('../pages/AshwinPage.jsx'),
    'AshwinPage',
  ),

  '/parag': loadPage(
    () => import('../pages/ParagPage.jsx'),
    'ParagPage',
  ),

  '/events': loadPage(
    () => import('../pages/EventsPage.jsx'),
    'EventsPage',
  ),

  '/careers': loadPage(
    () => import('../pages/CareersPage.jsx'),
    'CareersPage',
  ),

  '/terms-of-use': loadPage(
    () => import('../pages/TermsOfUsePage.jsx'),
    'TermsOfUsePage',
  ),

  '/contact': loadPage(
    () => import('../pages/contact/ContactPage.jsx'),
    'ContactPage',
  ),

  '/faq': loadPage(
    () => import('../pages/faq/FaqPage.jsx'),
    'FaqPage',
  ),

  '/privacy-policy': loadPage(
    () => import('../pages/privacy-policy/PrivacyPolicyPage.jsx'),
    'PrivacyPolicyPage',
  ),
}

export const pages = Object.fromEntries(
  Object.entries(routeLoaders).map(([path, load]) => [path, lazy(load)]),
)

export const migratedRoutes = Object.keys(routeLoaders)

export function destinationFor(href) {
  const path = href.split(/[?#]/)[0].replace(/\/+$/, '') || '/'

  return migratedRoutes.includes(path)
    ? href
    : new URL(href, 'https://www.vitamin-d.in').href
}
