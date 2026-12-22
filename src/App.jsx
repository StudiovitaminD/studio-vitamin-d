import { lazy, Suspense } from 'react'
import { SiteLayout } from './components/SiteLayout.jsx'
import './pages/home/home-fonts.css'

const pages = {
  '/': lazy(() =>
    import('./pages/home/HomePage.jsx').then(module => ({
      default: module.HomePage,
    }))
  ),
  '/services': lazy(() =>
    import('./pages/services/ServicesPage.jsx').then(module => ({
      default: module.ServicesPage,
    }))
  ),
  '/our-story': lazy(() =>
    import('./pages/OurStoryPage.jsx').then(module => ({
      default: module.OurStoryPage,
    }))
  ),
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = pages[path] ?? pages['/']

  return (
    <SiteLayout>
      <Suspense fallback={null}>
        <Page />
      </Suspense>
    </SiteLayout>
  )
}

export default App