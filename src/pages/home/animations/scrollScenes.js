import { gsap, ScrollTrigger, Flip } from './gsap.js'
import { visible, getScrollStage } from './utils.js'
import { services } from '../data/services.js'
import { caseStudies } from '../data/caseStudies.js'

const CARD_FADE_DURATION = 0.9
const CARD_FADE_EASE = 'power2.out'
const CARD_SLIDE_DURATION = 1.2
const CARD_SLIDE_EASE = 'power3.inOut'


const SERVICE_LINKS = services.map(service => service.href)
const SERVICE_COLORS = services.map(service => service.color)
const WORK_LINKS = caseStudies.map(study => study.href)

const SCENES = [
  {
    section: '.framer-16hv444',
    component: '.framer-lxW9h',
    variants: ['bivwyf', 'qtaj', '1aj1j3k', 'crxe45'],
    cards: ['.framer-ttthy', '.framer-f9cnbg', '.framer-1t052u5', '.framer-8r8t8g'],
    dots: '.framer-ffxp0m > div',
  },
  {
    section: '.framer-1ktfygr',
    component: '.framer-AQGU7.framer-v-1wvloy2, .framer-AQGU7.framer-v-1frkmfy, .framer-AQGU7.framer-v-1tvn9rw, .framer-AQGU7.framer-v-z4fpcs, .framer-AQGU7.framer-v-1uab6mp, .framer-AQGU7.framer-v-1x3m4pk, .framer-AQGU7.framer-v-l3evv2, .framer-AQGU7.framer-v-1r3byw4',
    variants: ['1uab6mp', '1x3m4pk', 'l3evv2', '1r3byw4'],
    tabletVariants: ['1wvloy2', '1frkmfy', '1tvn9rw', 'z4fpcs'],
    cards: ['.framer-1uz7gpo', '.framer-eti5ci', '.framer-7zio98', '.framer-rv4r5r'],
    dots: '.framer-1lxszhu > div',
    compactService: true,
  },
  {
    section: '.framer-l59umx',
    component: '.framer-0YTyi',
    variants: ['19ha4sk', '1wasz8e', '1i0h6gw', '1wx3bef'],
    cards: ['.framer-xlzzxh-container', '.framer-efwtht-container', '.framer-hj8xfj-container', '.framer-1cg030l-container'],
    dots: '.framer-vw5dzo > div',
  },
  {
    section: '.framer-qmknrx',
    component: '.framer-2nbPn',
    variants: ['1biwyf2', '1r2d7mk', 'qyasi1', '1197fhq'],
    tabletVariants: ['109hixe', '1ah3jn', '8c8vhe', '1g0xra5'],
    cards: ['.framer-1orx10c-container', '.framer-u1yhk5-container', '.framer-1imlkhv-container', '.framer-8kkle-container'],
    compactWork: true,
  },
  {
    section: '.framer-1rfvc4b',
    component: '.framer-6dKwX',
    variants: ['1efg4ho', '16haa7p', '1n2tyku'],
    cards: ['.framer-m8c5j9', '.framer-6jvz21', '.framer-32rcpr'],
    showOnlyActive: true,
    dots: '.framer-6dKwX .framer-QhyoK',
  },
  {
    section: '.framer-mqdfwv',
    component: '.framer-jguTI',
    variants: ['13ivcbq', '10u0p9d', '1mprdti'],
    cards: ['.framer-yhg0l', '.framer-ona6sl', '.framer-znt9dz'],
    showOnlyActive: true,
    compactAbout: true,
    dots: '.framer-s03l78 > div',
  },
]
export function setupScenes(root, reduced, cleanups) {
  const scenes = SCENES.flatMap(config => {
    const section = root.querySelector(config.section)
    if (!section) return []
    return [...section.querySelectorAll(config.component)].map(component => ({
      ...config, section, component,
      tablet: config.tabletVariants?.some(id => component.classList.contains('framer-v-' + id)),
      active: -1,
    }))
  })

  function updateScene(scene, progress, animate = true) {
    if (!visible(scene.section) || !visible(scene.component)) return
    const variants = scene.tablet ? scene.tabletVariants : scene.variants
    // Give the first and last cards the same reading distance as the
    // middle cards; rounding previously cut both end intervals in half.
    const index = getScrollStage(progress, variants.length)
    if (index === scene.active) return
    const previous = scene.active
    const bounds = scene.section.getBoundingClientRect()
    const shouldAnimate = previous !== -1 && animate && !reduced.matches &&
      bounds.top < window.innerHeight && bounds.bottom > 0
    const cards = scene.cards.map(selector => scene.component.querySelector(selector)).filter(Boolean)

    // Capture the real pre-change bounds. Framer variants switch between
    // left/right (desktop work) and top/bottom (compact work); those CSS
    // values cannot reliably be interpolated when one is "auto".
    // Flip animates the positional difference using GPU-friendly transforms.
    const state = shouldAnimate && !scene.showOnlyActive ? Flip.getState(cards) : null
    if (!state) Flip.killFlipsOf(cards)
    scene.stopFade?.()
    scene.colorTween?.kill()
    const previousColor = scene.compactService ? getComputedStyle(scene.component).backgroundColor : null
    scene.active = index
    for (const variant of [...scene.variants, ...(scene.tabletVariants || [])]) {
      scene.component.classList.remove('framer-v-' + variant)
    }
    scene.component.classList.add('framer-v-' + variants[index])
    scene.component.dataset.activeStage = String(index)
    if (scene.compactService) {
      scene.component.setAttribute('href', SERVICE_LINKS[index])
      scene.component.style.backgroundColor = SERVICE_COLORS[index]
      if (shouldAnimate) {
        scene.colorTween = gsap.fromTo(scene.component, {
          backgroundColor: previousColor,
        }, {
          backgroundColor: SERVICE_COLORS[index],
          duration: CARD_SLIDE_DURATION,
          ease: CARD_SLIDE_EASE,
          overwrite: 'auto',
        })
      }
    }
    if (scene.cards) {
      scene.cards.forEach((selector, cardIndex) => {
        const card = scene.component.querySelector(selector)
        if (!card) return
        card.setAttribute('aria-hidden', String(cardIndex !== index))
        if (!scene.compactService) card.inert = cardIndex !== index
        if (scene.showOnlyActive) {
          // Compact Why-us layers share one grid cell. Hidden cards still
          // reserve the longest statement's height, so the heading stays put.
          card.style.display = scene.compactAbout || cardIndex === index ? 'flex' : 'none'
          if (scene.compactAbout) {
            card.style.visibility = cardIndex === index ? 'visible' : 'hidden'
          }
          if (cardIndex === index) {
            card.style.opacity = '1'
            card.querySelectorAll('[style]').forEach(child => {
              if (child.style.opacity === '0') child.style.opacity = '1'
            })
          }
        }
        if (scene.compactWork) {
          card.dataset.vdHref = WORK_LINKS[cardIndex]
          card.setAttribute('role', 'link')
          card.tabIndex = cardIndex === index ? 0 : -1
        }
      })
      const activeCard = scene.component.querySelector(scene.cards[index])
      // The live case-study and services sections use opaque, overlapping
      // cards, not fades. Only the Why-us text gets an opacity reveal.
      if (activeCard && shouldAnimate && scene.showOnlyActive) {
        const originalOpacity = activeCard.style.opacity
        let tween
        const restore = () => {
          activeCard.style.opacity = originalOpacity
          scene.stopFade = null
        }
        tween = gsap.fromTo(activeCard, { opacity: 0.6 }, {
          opacity: 1,
          duration: CARD_FADE_DURATION,
          ease: CARD_FADE_EASE,
          overwrite: 'auto',
          onComplete: restore,
        })
        scene.stopFade = () => {
          tween.kill()
          restore()
        }
      }
    }
    if (state) {
      Flip.from(state, {
        duration: CARD_SLIDE_DURATION,
        ease: CARD_SLIDE_EASE,
        scale: false,
        absolute: false,
        prune: true,
      })
    }
    if (scene.dots) {
      scene.component.querySelectorAll(scene.dots).forEach((dot, dotIndex) => {
        if (scene.compactAbout) {
          dot.style.order = String(dotIndex)
          dot.style.height = dotIndex === index ? '50px' : '22px'
          dot.style.opacity = dotIndex === index ? '1' : '0.3'
        }
        const mark = dot.matches('.framer-QhyoK') ? dot : dot.querySelector('.framer-QhyoK')
        if (mark) {
          mark.style.opacity = scene.compactService && dotIndex !== index ? '0.3' : '1'
          if (!scene.compactService) mark.style.backgroundColor = dotIndex === index ? '#343434' : '#d9d9d9'
        }
        dot.setAttribute('aria-current', dotIndex === index ? 'step' : 'false')
      })
    }
  }

  // The existing CSS already pins the cards with position: sticky.
  // ScrollTrigger only controls stage progress; a second pin would
  // add spacers and break the original responsive layout.
  const mm = gsap.matchMedia()
  mm.add({
    phone: '(max-width: 809.98px)',
    tablet: '(min-width: 810px) and (max-width: 1279.98px)',
    desktop: '(min-width: 1280px) and (max-width: 1919.98px)',
    wide: '(min-width: 1920px)',
    reduced: '(prefers-reduced-motion: reduce)',
  }, () => {
    const activeScenes = scenes.filter(scene =>
      visible(scene.section) && visible(scene.component)
    )
    const triggers = activeScenes.map(scene => {
      scene.active = -1
      // Run Flip after ScrollTrigger has finished its own scroll measurement.
      // This avoids changing layout during ScrollTrigger's internal update
      // and keeps rapid reverse scroll / live breakpoint changes reliable.
      const update = self => {
        scene.pendingProgress = self.progress
        if (scene.frame) return
        scene.frame = requestAnimationFrame(() => {
          scene.frame = 0
          updateScene(scene, scene.pendingProgress)
        })
      }
      const refresh = self => {
        cancelAnimationFrame(scene.frame || 0)
        scene.frame = 0
        updateScene(scene, self.progress, false)
      }
      const trigger = ScrollTrigger.create({
        trigger: scene.section,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: update,
        onRefresh: refresh,
      })
      updateScene(scene, trigger.progress, false)
      scene.component.dataset.vdScrollDriver = 'gsap'
      return trigger
    })
    return () => {
      triggers.forEach(trigger => trigger.kill())
      activeScenes.forEach(scene => {
        cancelAnimationFrame(scene.frame || 0)
        scene.frame = 0
        Flip.killFlipsOf(scene.cards.map(selector => scene.component.querySelector(selector)).filter(Boolean))
        scene.stopFade?.()
        scene.colorTween?.kill()
        delete scene.component.dataset.vdScrollDriver
      })
    }
  }, root)
  cleanups.push(() => mm.revert())
}
