import { BrandMark } from './BrandMark.jsx'
import footerAccent from '../../Assets/Vector.svg'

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
          <a href="https://www.instagram.com/studiovitamind/" aria-label="Studio Vitamin-D on Instagram">
            <svg viewBox="0 0 640 640" aria-hidden="true">
              <path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/company/studio-vitamin-d/" aria-label="Studio Vitamin-D on LinkedIn">
            <svg viewBox="0 0 640 640" aria-hidden="true">
              <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z" />
            </svg>
          </a>
        </div>
        <img className="footer-accent" src={footerAccent} alt="" />
      </section>
    </footer>
  )
}
