import { useEffect, useState } from 'react'
import menuIcon from '../../Assets/Menu.svg'
import { BrandMark } from './BrandMark.jsx'

import { primaryLinks, mobileLinks } from '../data/navigation.js'
import { SocialLinks } from './SocialLinks.jsx'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [menuOpen])

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryLinks.map(({ label, href }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <img src={menuIcon} alt="" />
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <button
          className="menu-close"
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <span />
          <span />
        </button>
        <div className="mobile-nav__content">
          <div className="mobile-nav__links">
            {mobileLinks.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <SocialLinks className="mobile-nav__socials" />
        </div>
      </nav>
    </>
  )
}
