import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import { PageContainer } from './PageContainer.jsx'

/**
 * Shared chrome for every route. Page work should be passed as children to
 * PageContainer; keep navigation and footer changes in this component tree.
 */
export function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <Header />
      <PageContainer>{children}</PageContainer>
      <Footer />
    </div>
  )
}
