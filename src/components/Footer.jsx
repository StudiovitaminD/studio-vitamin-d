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
          <svg viewBox="0 0 640 640" aria-hidden="true">
            <path d="M342.6 41.4C330.1 28.9 309.8 28.9 297.3 41.4L169.3 169.4C156.8 181.9 156.8 202.2 169.3 214.7C181.8 227.2 202.1 227.2 214.6 214.7L288 141.3L288 576C288 593.7 302.3 608 320 608C337.7 608 352 593.7 352 576L352 141.3L425.4 214.7C437.9 227.2 458.2 227.2 470.7 214.7C483.2 202.2 483.2 181.9 470.7 169.4L342.7 41.4z" />
          </svg>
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
