import { lazy, Suspense, useMemo } from 'react'
import { SiteLayout } from './components/SiteLayout.jsx'
import { pages } from './data/routes.js'
import { getPageSEO, isNotFoundPath, normalizePath } from './data/seo.mjs'
import { usePageMetadata } from './hooks/usePageMetadata.js'
import './pages/home/home-fonts.css'

const CMS = lazy(() => import('./CMS.jsx'))
const NotFoundPage = lazy(() => import('./pages/not-found/NotFoundPage.jsx').then(module => ({ default: module.NotFoundPage })))

function App() {
  const path = normalizePath(window.location.pathname)
  const seo = useMemo(() => getPageSEO(path), [path])
  usePageMetadata(seo)
  if (path === '/cms') return <Suspense fallback="Loading…"><CMS admin /></Suspense>

  const collection = isNotFoundPath(path) ? null : /^\/(blogs?|work|case-study)(?:\/([^/]+))?$/.exec(path)
  const Page = Object.hasOwn(pages, path) ? pages[path] : NotFoundPage

  return (
    <SiteLayout>
      <Suspense fallback={null}>
        {collection
          ? <CMS kind={collection[1].startsWith('blog') ? 'Blog' : 'Work'} slug={collection[2]} />
          : <Page />}
      </Suspense>
    </SiteLayout>
  )
}

export default App
