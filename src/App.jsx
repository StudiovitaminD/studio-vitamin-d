import { lazy, Suspense } from 'react'
import { SiteLayout } from './components/SiteLayout.jsx'
import { routeLoaders } from './data/routes.js'
import './pages/home/home-fonts.css'

const pages = Object.fromEntries(
  Object.entries(routeLoaders).map(([path, loader]) => [
    path,
    lazy(loader),
  ]),
)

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