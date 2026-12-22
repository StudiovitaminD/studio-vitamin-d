import { lazy, Suspense } from 'react'
import { SiteLayout } from './components/SiteLayout.jsx'
import { OurStoryPage } from './pages/OurStoryPage.jsx'
import { AshwinPage } from './pages/AshwinPage.jsx'
import { ParagPage } from './pages/ParagPage.jsx'
import { EventsPage } from './pages/EventsPage.jsx'
import { CareersPage } from './pages/CareersPage.jsx'
import { TermsOfUsePage } from './pages/TermsOfUsePage.jsx'
import { HomePage } from './pages/home/HomePage.jsx'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = pages[path] ?? pages['/']

  return (
    <SiteLayout>
      {page === '/our-story' && <OurStoryPage />}
      {page === '/ashwin' && <AshwinPage />}
      {page === '/parag' && <ParagPage />}
      {page === '/events' && <EventsPage />}
      {page === '/careers' && <CareersPage />}
      {page === '/terms-of-use' && <TermsOfUsePage />}
      {page !== '/our-story' && page !== '/ashwin' && page !== '/parag' && page !== '/events' && page !== '/careers' && page !== '/terms-of-use' && <HomePage />}
    </SiteLayout>
  )
}

export default App