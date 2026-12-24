import { lazy, Suspense } from 'react'
import { SiteLayout } from './components/SiteLayout.jsx'
<<<<<<< ours
import { AshwinPage } from './pages/AshwinPage.jsx'
import { ParagPage } from './pages/ParagPage.jsx'
import { EventsPage } from './pages/EventsPage.jsx'
import { CareersPage } from './pages/CareersPage.jsx'
import { TermsOfUsePage } from './pages/TermsOfUsePage.jsx'
import { HomePage } from './pages/home/HomePage.jsx'
import { routeLoaders } from './data/routes.js'
import './pages/home/home-fonts.css'
const CMS = lazy(() => import('./CMS.jsx'))

const localPages = {
  '/ashwin': AshwinPage,
  '/parag': ParagPage,
  '/events': EventsPage,
  '/careers': CareersPage,
  '/terms-of-use': TermsOfUsePage,
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/admin') return <Suspense fallback="Loading…"><CMS admin /></Suspense>
  const collection = /^\/(blogs?|work|case-study)(?:\/([^/]+))?$/.exec(path)
  const Page = routeLoaders[path]
    ? lazy(routeLoaders[path])
    : localPages[path] ?? HomePage

  return (
    <SiteLayout>
      <Suspense fallback={null}>
        {collection ? <CMS kind={collection[1].startsWith('blog') ? 'Blog' : 'Work'} slug={collection[2]} /> : <Page />}
      </Suspense>
    </SiteLayout>
  )
}

export default App
