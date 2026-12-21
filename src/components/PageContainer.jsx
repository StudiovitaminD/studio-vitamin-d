/** The shared, responsive canvas for all page-specific content. */
export function PageContainer({ children }) {
  return (
    <main id="main-content" className="page-container">
      {children}
    </main>
  )
}
