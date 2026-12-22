import { gsap } from './gsap.js'
import { visible } from './utils.js'

// The studio gallery uses one full-size photo per tile. Unlike logo tickers,
// each photo must be completely still for three seconds before the next slide.
const PHOTO_HOLD_MS = 3000
const PHOTO_SLIDE_MS = 500

export function setupPhotoCarousels(root, reduced, cleanups) {
  const controllers = new Map()

  root.querySelectorAll('[data-vd-photo-carousel]').forEach(section => {
    const track = section.querySelector('ul')
    if (!track) return

    const items = [...track.children]
    const firstSrc = items[0]?.querySelector('img')?.getAttribute('src')
    if (!firstSrc) return

    // The published markup already contains copies of its original photo
    // sequence. Use the first copy at the end for an uninterrupted loop.
    const firstRepeat = items.findIndex((item, i) =>
      i > 0 && item.querySelector('img')?.getAttribute('src') === firstSrc
    )
    const count = firstRepeat > 0 ? firstRepeat : items.length
    if (count < 2) return

    let appendedSlide = null
    if (firstRepeat < 0) {
      appendedSlide = items[0].cloneNode(true)
      track.appendChild(appendedSlide)
      items.push(appendedSlide)
    }

    items.forEach(item => {
      if (item.firstElementChild) {
        item.firstElementChild.style.visibility = 'visible'
        item.firstElementChild.style.transform = 'none'
      }
    })

    let index = 0
    let inView = false
    let timer = null
    let motion = null
    let disposed = false

    const position = slide => ({
      xPercent: -slide * 100,
      x: -slide * (parseFloat(getComputedStyle(track).columnGap) || 0),
    })

    const mark = slide => {
      section.dataset.vdActivePhoto = String(slide % count)
      items.forEach((item, i) => {
        item.setAttribute('aria-hidden', String(i !== slide))
      })
    }

    const show = slide => {
      gsap.set(track, position(slide))
      mark(slide)
    }

    const canPlay = () =>
      !disposed && inView && !document.hidden && !reduced.matches && visible(section)

    const stopTimer = () => {
      if (timer !== null) clearTimeout(timer)
      timer = null
    }

    const schedule = () => {
      stopTimer()
      if (!canPlay() || motion) return
      timer = setTimeout(advance, PHOTO_HOLD_MS)
    }

    const advance = () => {
      timer = null
      if (!canPlay()) return

      const next = index + 1
      mark(next)
      motion = gsap.to(track, {
        ...position(next),
        duration: PHOTO_SLIDE_MS / 1000,
        ease: 'power2.inOut',
        overwrite: 'auto',
        onComplete: () => {
          if (disposed) return
          index = next % count
          // Duplicate first photo and real first photo are identical.
          // Reset invisibly, then wait a full three seconds.
          show(index)
          motion = null
          schedule()
        },
      })
    }

    track.style.willChange = 'transform'
    show(0)

    controllers.set(section, {
      setVisible(value) {
        if (inView === value) return
        inView = value
        if (!inView && motion) motion.progress(1)
        schedule()
      },
      sync() {
        if (!canPlay() && motion) motion.progress(1)
        schedule()
      },
      dispose() {
        disposed = true
        stopTimer()
        motion?.kill()
        appendedSlide?.remove()
        track.style.transform = 'none'
        track.style.willChange = ''
        delete section.dataset.vdActivePhoto
        items.forEach(item => item.removeAttribute('aria-hidden'))
      },
    })
  })

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => controllers.get(entry.target)?.setVisible(entry.isIntersecting))
  }, { threshold: 0.05 })
  controllers.forEach((_, section) => observer.observe(section))

  const sync = () => controllers.forEach(controller => controller.sync())
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)

  cleanups.push(() => {
    observer.disconnect()
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)
    controllers.forEach(controller => controller.dispose())
  })
}
