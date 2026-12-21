import { BrandMark } from './BrandMark.jsx'

const navigation = [
  [
    { label: 'home', href: '/' },
    { label: 'work', href: '/case-study' },
    { label: 'services', href: '/services' },
    { label: 'our story', href: '/our-story' },
  ],
  [
    { label: 'events', href: '/events' },
    { label: 'blog', href: '/blogs' },
    { label: 'careers', href: '/careers' },
    { label: 'contact', href: '/contact' },
  ],
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__links">
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((column, index) => (
            <div className="footer-nav__column" key={index}>
              {column.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
            </div>
          ))}
        </nav>

        <div className="footer-meta">
          <BrandMark compact />
          <div className="footer-meta__legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-of-use">Terms of use</a>
            <a href="/faq">FAQs</a>
          </div>
          <small>© {new Date().getFullYear()} Studio Vitamin-D Pvt. Ltd.</small>
        </div>
      </div>

      <section className="site-footer__contact" aria-labelledby="footer-contact-title">
        <h2 id="footer-contact-title">great things start with<br />a conversation !</h2>
        <a className="talk-button" href="/contact">
          <span aria-hidden="true">↗</span>
          let’s<br />talk
        </a>
        <div className="social-links">
          <a href="https://www.instagram.com/studiovitamind/" aria-label="Studio Vitamin-D on Instagram">ig</a>
          <a href="https://www.linkedin.com/company/studio-vitamin-d/" aria-label="Studio Vitamin-D on LinkedIn">in</a>
        </div>
      </section>
    </footer>
  )
}
