import { gsap } from './gsap.js'
import { visible } from './utils.js'

export function setupMarquees(root, reduced, cleanups) {
  const tracks = root.querySelectorAll(
    'section[data-vd-carousel]:not([data-vd-slider]):not([data-vd-photo-carousel]) ul, ul[data-vd-testimonials], [aria-label="Logo ticker"] > div:first-of-type'
  )
  tracks.forEach(track => {
    const items = [...track.children]
    if (!items.length) return
    const firstImage = item => item?.querySelector('img')?.getAttribute('src') || item?.textContent || ''
    if (track.tagName === 'UL') {
      items.forEach(item => {
        if (item.firstElementChild) {
          item.firstElementChild.style.visibility = 'visible'
          item.firstElementChild.style.transform = 'none'
        }
      })
    }
    // Observe the unmoving viewport, not the translated track.
    const viewport = track.parentElement || track
    const originalTransform = track.style.transform
    track.classList.add('vd-marquee')
    let tween = null
    let inView = false
    let hovered = false
    let loopDistance = 0
    const sync = () => {
      const canPlay = inView && visible(track) && !hovered &&
        !track.contains(document.activeElement) && !document.hidden && !reduced.matches
      if (reduced.matches) tween?.progress(0)
      tween?.paused(!canPlay)
    }
    const measure = () => {
      if (!visible(track)) return
      const first = items[0].firstElementChild || items[0]
      const duplicateItem = items.find((item, i) => i > 0 && firstImage(item) && firstImage(item) === firstImage(items[0]))
      const duplicate = duplicateItem?.firstElementChild || duplicateItem
      const distance = duplicate
        ? duplicate.getBoundingClientRect().left - first.getBoundingClientRect().left
        : track.scrollWidth / 2
      if (distance <= 0 || Math.abs(distance - loopDistance) < 0.5) return
      const progress = tween?.progress() || 0
      tween?.kill()
      loopDistance = distance
      gsap.set(track, { x: 0, xPercent: 0 })
      tween = gsap.to(track, {
        x: -distance,
        duration: Math.max(14, distance / 45),
        ease: 'none',
        repeat: -1,
        paused: true,
      })
      tween.progress(progress)
      sync()
    }
    const enter = () => { hovered = true; sync() }
    const leave = () => { hovered = false; sync() }
    const focusOut = () => requestAnimationFrame(sync)
    const observer = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting)
      sync()
    })
    observer.observe(viewport)
    const resize = new ResizeObserver(measure)
    resize.observe(track)
    const media = [...track.querySelectorAll('img')]
    media.forEach(img => img.addEventListener('load', measure))
    viewport.addEventListener('mouseenter', enter)
    viewport.addEventListener('mouseleave', leave)
    viewport.addEventListener('focusin', sync)
    viewport.addEventListener('focusout', focusOut)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    const frame = requestAnimationFrame(measure)
    cleanups.push(() => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      tween?.kill()
      tween = null
      track.style.transform = originalTransform
      track.classList.remove('vd-marquee')
      media.forEach(img => img.removeEventListener('load', measure))
      viewport.removeEventListener('mouseenter', enter)
      viewport.removeEventListener('mouseleave', leave)
      viewport.removeEventListener('focusin', sync)
      viewport.removeEventListener('focusout', focusOut)
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    })
  })
}
