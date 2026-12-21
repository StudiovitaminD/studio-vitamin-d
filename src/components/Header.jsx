import { useState } from 'react'
import { BrandMark } from './BrandMark.jsx'

const primaryLinks = [
  { label: 'work', href: '/case-study' },
  { label: 'services', href: '/services' },
  { label: 'our story', href: '/our-story' },
]

const mobileLinks = [
  ...primaryLinks,
  { label: 'events', href: '/events' },
  { label: 'blog', href: '/blogs' },
  { label: 'careers', href: '/careers' },
  { label: 'contact', href: '/contact' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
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
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
      >
        {mobileLinks.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
