import { SiteLayout } from './components/SiteLayout.jsx'
import { OurStoryPage } from './pages/OurStoryPage.jsx'
import { HomePage } from './pages/home/HomePage.jsx'

function App() {
  const page = window.location.pathname

  return (
    <SiteLayout>
      {page === '/our-story' && <OurStoryPage />}
      {page !== '/our-story' && <HomePage />}
    </SiteLayout>
  )
}

export default App
