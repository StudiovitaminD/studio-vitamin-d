import { gsap } from './gsap.js'
import { visible } from './utils.js'

const TESTIMONIAL_INTERVAL_MS = 7000
const TESTIMONIAL_SLIDE_DURATION = 0.65

export function setupTestimonials(root, reduced, cleanups) {
  root.querySelectorAll('.framer-vd9ssx-container section[data-vd-slider]').forEach(section => {
    const items = [...section.querySelectorAll('[data-vd-testimonial-item]')]
    if (items.length < 2) return

    section.setAttribute('aria-roledescription', 'carousel')
    section.setAttribute('aria-label', 'Customer testimonials')
    let index = 0
    let startX = null
    let transition = null
    let timer = null
    let inView = false
    let disposed = false

    const render = (direction = 0) => {
      transition?.progress(1).kill()
      transition = null
      section.dataset.vdActiveTestimonial = String(index)
      items.forEach((item, i) => {
        const active = i === index
        item.style.display = active ? 'contents' : 'none'
        item.setAttribute('aria-hidden', String(!active))
        item.inert = !active
        const card = item.firstElementChild
        if (card) card.style.visibility = active ? 'visible' : 'hidden'
      })
      if (direction && !reduced.matches) {
        transition = gsap.fromTo(items[index].firstElementChild, {
          opacity: 0,
          x: 24 * direction,
        }, {
          opacity: 1,
          x: 0,
          duration: TESTIMONIAL_SLIDE_DURATION,
          ease: 'power2.inOut',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        })
      }
    }

    const step = direction => {
      index = (index + direction + items.length) % items.length
      render(direction)
    }

    const canAdvance = () => !disposed && inView && !document.hidden &&
      !reduced.matches && startX === null && visible(section) &&
      !section.contains(document.activeElement)

    // Only the visible responsive carousel runs. Give each quote a full
    // seven seconds when entering view, resuming, or swiping manually.
    const schedule = () => {
      clearTimeout(timer)
      timer = null
      if (!canAdvance()) return
      timer = setTimeout(() => {
        if (canAdvance()) step(1)
        schedule()
      }, TESTIMONIAL_INTERVAL_MS)
    }

    const down = event => {
      if (!event.isPrimary || event.button !== 0) return
      startX = event.clientX
      schedule()
    }
    const up = event => {
      if (!event.isPrimary || startX === null) return
      const distance = event.clientX - startX
      startX = null
      if (Math.abs(distance) > 40) step(distance < 0 ? 1 : -1)
      schedule()
    }
    const cancel = () => {
      if (startX === null) return
      startX = null
      schedule()
    }
    const focusOut = () => queueMicrotask(schedule)

    section.addEventListener('pointerdown', down)
    section.addEventListener('pointerup', up)
    section.addEventListener('pointercancel', cancel)
    section.addEventListener('pointerleave', cancel)
    section.addEventListener('focusin', schedule)
    section.addEventListener('focusout', focusOut)
    document.addEventListener('visibilitychange', schedule)
    reduced.addEventListener('change', schedule)
    render()

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      schedule()
    }, { threshold: 0.1 })
    observer.observe(section)

    cleanups.push(() => {
      disposed = true
      observer.disconnect()
      clearTimeout(timer)
      transition?.progress(1).kill()
      section.removeEventListener('pointerdown', down)
      section.removeEventListener('pointerup', up)
      section.removeEventListener('pointercancel', cancel)
      section.removeEventListener('pointerleave', cancel)
      section.removeEventListener('focusin', schedule)
      section.removeEventListener('focusout', focusOut)
      document.removeEventListener('visibilitychange', schedule)
      reduced.removeEventListener('change', schedule)
    })
  })
}
