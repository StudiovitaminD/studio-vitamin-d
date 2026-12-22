import { ScrollTrigger, useGSAP } from './animations/gsap.js'
import { setupScenes } from './animations/scrollScenes.js'
import { setupHeroEntrance, setupHeroVideo } from './animations/hero.js'
import { setupReveals } from './animations/reveals.js'
import { setupTestimonials } from './animations/testimonials.js'
import { setupPhotoCarousels } from './animations/photoCarousels.js'
import { setupMarquees } from './animations/marquees.js'

/** Homepage-only animation runtime; SiteLayout owns navigation state. */
export function useHomeInteractions(homeRef) {
  useGSAP(() => {
    const root = homeRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cleanups = []
    const onClick = event => {
      const nested = event.target.closest?.('[data-vd-href]')
      if (nested?.dataset.vdHref && !event.target.closest('a')) {
        event.preventDefault()
        window.location.assign(nested.dataset.vdHref)
      }
    }
    const onKey = event => {
      const nested = event.target.closest?.('[data-vd-href]')
      if (nested?.dataset.vdHref && ['Enter', ' '].includes(event.key)) {
        event.preventDefault()
        window.location.assign(nested.dataset.vdHref)
      }
    }
    root.addEventListener('click', onClick)
    root.addEventListener('keydown', onKey)
    cleanups.push(() => root.removeEventListener('click', onClick), () => root.removeEventListener('keydown', onKey))
    setupScenes(root, reduced, cleanups)
    setupHeroEntrance(root, reduced, cleanups)
    setupReveals(root, reduced, cleanups)
    setupTestimonials(root, reduced, cleanups)
    setupPhotoCarousels(root, reduced, cleanups)
    setupMarquees(root, reduced, cleanups)
    setupHeroVideo(root, cleanups)

    // Font loading can change the scroll offsets after initial render.
    let disposed = false
    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh()
    }
    const frame = requestAnimationFrame(refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      cleanups.reverse().forEach(cleanup => cleanup())
    }
  }, { scope: homeRef, dependencies: [homeRef], revertOnUpdate: true })
}
