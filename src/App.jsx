import { SiteLayout } from './components/SiteLayout.jsx'
import { OurStoryPage } from './pages/OurStoryPage.jsx'

function App() {
  const page = window.location.pathname

  return (
    <SiteLayout>
      {page === '/our-story' && <OurStoryPage />}
    </SiteLayout>
  )
}

export default App
