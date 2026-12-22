import { useEffect, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../home/animations/gsap.js'

export function useServiceDetail(page, { groups, seo }) {
  const [activeId, setActiveId] = useState(groups[0].id)

  useEffect(() => {
    const previousTitle = document.title
    let meta = document.querySelector('meta[name="description"]')
    const created = !meta
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    const previousDescription = meta.content
    document.title = seo.title
    meta.content = seo.description

    return () => {
      document.title = previousTitle
      if (created) meta.remove()
      else meta.content = previousDescription
    }
  }, [seo])

  useGSAP(() => {
    const root = page.current
    const select = gsap.utils.selector(root)
    const header = document.querySelector('.site-header')
    const sidebar = root.querySelector('.detail-sidebar')
    const sections = select('.detail-group')

    // Measure the existing header instead of creating a second header or
    // hard-coding offsets that can break on another screen size.
    const measure = () => {
      root.style.setProperty('--detail-header-height', `${header?.offsetHeight ?? 0}px`)
      root.style.setProperty('--detail-nav-height', `${sidebar.offsetHeight}px`)
    }
    const offset = () => {
      const scrollMargin = Number.parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0
      return scrollMargin + 24
    }
    const syncActive = () => {
      const boundary = offset()
      let current = sections[0]
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= boundary) current = section
      }
      setActiveId(current.id)
    }
    measure()

    // Triggers update the active anchor when scrolling in either direction.
    sections.forEach(section => {
      ScrollTrigger.create({
        trigger: section,
        start: () => `top top+=${offset()}`,
        onEnter: syncActive,
        onLeaveBack: syncActive,
        invalidateOnRefresh: true,
      })
    })
    ScrollTrigger.addEventListener('refresh', syncActive)

    const media = gsap.matchMedia()
    media.add({
      desktop: '(min-width: 810px)',
      mobile: '(max-width: 809.98px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
      if (conditions.reduce) return
      if (!window.location.hash) {
        gsap.from(select('[data-detail-entrance]'), {
          autoAlpha: 0, y: 20, duration: .8, stagger: .12,
          ease: 'power3.out', clearProps: 'opacity,visibility,transform',
        })
      }
      // Independent floating motion: the live desktop icon travels 0–20px.
      // Pause the infinite tween outside the hero viewport.
      const icon = select('[data-detail-icon]')[0]
      if (icon) {
        const float = gsap.fromTo(icon, { y: 0 }, {
          y: conditions.mobile ? 12 : 20,
          duration: .85,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          repeatDelay: .15,
          paused: true,
        })
        const syncFloat = trigger => {
          if (trigger.isActive) float.resume()
          else float.pause()
        }
        ScrollTrigger.create({
          trigger: root.querySelector('.detail-hero'),
          start: 'top bottom',
          end: 'bottom top',
          onToggle: syncFloat,
          onRefresh: syncFloat,
        })
      }

      select('[data-detail-reveal]').forEach(card => {
        gsap.from(card, {
          autoAlpha: 0, y: 24, duration: .75, ease: 'power3.out',
          clearProps: 'opacity,visibility,transform',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        })
      })
    }, root)

    let frame = 0
    let disposed = false
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        measure()
        ScrollTrigger.refresh()
      })
    }
    const observer = new ResizeObserver(refresh)
    if (header) observer.observe(header)
    observer.observe(sidebar)

    // Lazy routes render after the browser's initial hash lookup.
    const initialHash = window.location.hash
    const hashFrame = requestAnimationFrame(() => {
      const target = sections.find(section => `#${section.id}` === initialHash)
      target?.scrollIntoView({ block: 'start', behavior: 'instant' })
      syncActive()
    })
    document.fonts?.ready.then(() => { if (!disposed) refresh() })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      cancelAnimationFrame(hashFrame)
      observer.disconnect()
      ScrollTrigger.removeEventListener('refresh', syncActive)
      media.revert()
    }
  }, { scope: page, dependencies: [groups], revertOnUpdate: true })

  // Keep the active link visible in a horizontally scrolling phone nav.
  // Only scroll the nav itself, never the document.
  useEffect(() => {
    const nav = page.current.querySelector('.detail-nav')
    const link = nav.querySelector('[aria-current="location"]')
    if (!link || nav.scrollWidth <= nav.clientWidth) return
    const left = link.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft
    const right = left + link.offsetWidth
    if (left < nav.scrollLeft) nav.scrollLeft = left
    else if (right > nav.scrollLeft + nav.clientWidth) {
      nav.scrollLeft = right - nav.clientWidth
    }
  }, [activeId, page])

  return activeId
}
