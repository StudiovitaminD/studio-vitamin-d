import { BrandMark } from './BrandMark.jsx'
import { LetsTalkCTA } from './LetsTalkCTA.jsx'
import footerAccent from '../../Assets/footer-accent.svg'

import { footerLinks } from '../data/navigation.js'
import { SocialLinks } from './SocialLinks.jsx'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__links">
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((column, index) => (
            <div className="footer-nav__column" key={index}>
              {column.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
            </div>
          ))}
        </nav>

        <div className="footer-meta">
          <BrandMark compact />
          <div className="footer-meta__details">
            <div className="footer-meta__legal">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-of-use">Terms of use</a>
              <a href="/faq">FAQs</a>
            </div>
            <small>© {new Date().getFullYear()} Studio Vitamin-D Pvt. Ltd.</small>
          </div>
        </div>
      </div>

      <section className="site-footer__contact" aria-labelledby="footer-contact-title">
        <h2 id="footer-contact-title">great things start with<br />a conversation !</h2>
        <LetsTalkCTA variant="footer" />
        <SocialLinks className="social-links" />
        <img className="footer-accent" src={footerAccent} alt="" />
      </section>
    </footer>
  )
}
