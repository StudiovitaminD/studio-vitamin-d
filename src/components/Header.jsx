import { useLayoutEffect, useState } from 'react'
import menuIcon from '../../Assets/Menu.svg'
import { BrandMark } from './BrandMark.jsx'

import { primaryLinks, mobileLinks } from '../data/navigation.js'
import { SocialLinks } from './SocialLinks.jsx'
import './header.css'

const SCROLL_THRESHOLD = 10

function readScrollY() {
  // Ignore elastic overscroll at both ends of the document.
  const root = document.documentElement
  const maxY = root.scrollHeight - root.clientHeight
  return Math.max(0, Math.min(window.scrollY, maxY))
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  useLayoutEffect(() => {
    if (menuOpen) return

    let previousY = readScrollY()
    let travel = 0
    let frame = null

    const updateHeader = () => {
      frame = null
      const y = readScrollY()
      const delta = y - previousY
      previousY = y

      // Accumulate small trackpad movements until the direction changes.
      if (delta * travel < 0) travel = 0
      travel += delta
      if (y > 0 && Math.abs(travel) < SCROLL_THRESHOLD) return

      setHidden(y > 0 && travel > 0)
      travel = 0
    }

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateHeader)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    if (!menuOpen) return undefined

    // Lock the viewport only. A scrolling body would also capture the sticky
    // header and scroll scenes, leaving their tall tracks empty on screen.
    const root = document.documentElement
    const { overflowY, scrollbarGutter } = root.style
    const needsGutter = window.innerWidth > root.clientWidth &&
      !getComputedStyle(root).scrollbarGutter?.includes('stable')

    if (needsGutter) root.style.scrollbarGutter = 'stable'
    root.style.overflowY = 'hidden'

    return () => {
      root.style.overflowY = overflowY
      if (needsGutter) root.style.scrollbarGutter = scrollbarGutter
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={hidden && !menuOpen ? 'site-header site-header--hidden' : 'site-header'}
        onFocusCapture={() => setHidden(false)}
      >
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
            onClick={() => {
              setHidden(false)
              setMenuOpen((isOpen) => !isOpen)
            }}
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
