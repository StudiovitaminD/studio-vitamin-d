import { gsap, ScrollTrigger, useGSAP } from '../../home/animations/gsap.js'

export function useServicesAnimations(page) {
  useGSAP(() => {
    const root = page.current
    const mm = gsap.matchMedia()
    mm.add({
      desktop: '(min-width: 810px)',
      compact: '(max-width: 809.98px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
      if (conditions.reduce) return
      const select = gsap.utils.selector(root)
      const hero = gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.out' } })
      hero.from(select('[data-services-entrance]'), {
        opacity: 0, y: 22, stagger: 0.12, clearProps: 'opacity,transform',
      })
      if (conditions.desktop) {
        hero.from(select('.services-hero__shape'), {
          x: 100, opacity: 0, duration: 1.1, clearProps: 'opacity,transform',
        }, 0)
      }

      // No scroll pinning: longer copy on smaller screens must remain readable.
      select('.service-card').forEach((card, index) => {
        gsap.from(card, {
          x: (index % 2 ? 1 : -1) * (conditions.compact ? 18 : 45),
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        })
      })

      const tiles = select('.service-industries__tile')
      tiles.forEach((tile, index) => {
        const scale = conditions.compact ? 0.25 : 1
        gsap.from(tile, {
          x: Number(tile.dataset.fromX) * scale,
          y: Number(tile.dataset.fromY) * scale,
          opacity: 0,
          duration: 1,
          delay: index * 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: tile, start: 'top 94%', once: true },
        })
      })
    }, root)
    let cancelled = false
    document.fonts?.ready.then(() => { if (!cancelled) ScrollTrigger.refresh() })
    return () => { cancelled = true; mm.revert() }
  }, { scope: page })
}
