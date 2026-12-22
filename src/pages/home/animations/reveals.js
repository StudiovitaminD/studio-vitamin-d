import { gsap } from './gsap.js'

export function setupReveals(root, reduced, cleanups) {
  if (!('IntersectionObserver' in window)) return
  const active = new Map()
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      observer.unobserve(target)
      if (reduced.matches) return

      const original = {
        opacity: target.style.opacity,
        transform: target.style.transform,
      }
      const restore = () => {
        gsap.set(target, { clearProps: 'transform,opacity' })
        target.style.opacity = original.opacity
        target.style.transform = original.transform
        active.delete(target)
      }
      const tween = gsap.fromTo(target, {
        opacity: 0,
        transform: target.dataset.vdRevealFrom || 'translateY(45px)',
      }, {
        opacity: 1,
        transform: original.transform || 'none',
        duration: 0.85,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: restore,
      })
      active.set(target, () => {
        tween.kill()
        restore()
      })
    })
  }, { threshold: 0.08 })
  // The compact Why-us sticky panel must stay in place; its statements
  // already use the GSAP stage fade above.
  root.querySelectorAll('[data-vd-reveal]:not(.framer-1hq0tu)').forEach(element => observer.observe(element))
  const onPreferenceChange = () => {
    if (reduced.matches) [...active.values()].forEach(stop => stop())
  }
  reduced.addEventListener('change', onPreferenceChange)
  cleanups.push(() => {
    observer.disconnect()
    reduced.removeEventListener('change', onPreferenceChange)
    ;[...active.values()].forEach(stop => stop())
  })
}
