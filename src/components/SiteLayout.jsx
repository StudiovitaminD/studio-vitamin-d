import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import { PageContainer } from './PageContainer.jsx'
import Chatbot from './chatbot/Chatbot.jsx'

export function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <Header />

      <PageContainer>
        {children}
      </PageContainer>

      <Footer />

      <Chatbot />
    </div>
  )
}