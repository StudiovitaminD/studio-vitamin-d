import { gsap } from './gsap.js'
import { visible } from './utils.js'

export function setupHeroEntrance(root, reduced, cleanups) {
  const effects = [
    ['drc89x', { y: -500 }],
    ['1qxvyp4', { x: 500 }],
    ['c46ezt', { x: -250 }],
  ]
  if (reduced.matches) return
  const tweens = []
  effects.forEach(([id, from]) => {
    root.querySelectorAll(`[data-framer-appear-id="${id}"]`).forEach(target => {
      if (!visible(target)) return
      tweens.push(gsap.fromTo(target, from, {
        x: 0,
        y: 0,
        duration: 2,
        ease: 'power3.out',
        clearProps: 'transform',
        overwrite: 'auto',
      }))
    })
  })
  const finish = () => {
    if (reduced.matches) tweens.forEach(tween => tween.progress(1))
  }
  reduced.addEventListener('change', finish)
  cleanups.push(() => {
    reduced.removeEventListener('change', finish)
    tweens.forEach(tween => tween.revert())
  })
}

export function setupHeroVideo(root, cleanups) {
  const dialog = root.querySelector('.home-video-dialog')
  const player = dialog?.querySelector('video')
  const close = dialog?.querySelector('button')
  if (!dialog || !player || !close) return
  const triggers = [...root.querySelectorAll('.framer-HWEcc, [data-framer-name="Play"]')]
  let opener = null
  const open = event => {
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return
    event.preventDefault()
    opener = event.currentTarget
    const hero = opener.closest('[data-framer-name="Hero"]')
    const original = hero?.querySelector('video')
    if (!original) return
    player.src = original.getAttribute('src')
    dialog.showModal()
    player.play().catch(() => {})
  }
  const dismiss = () => dialog.close()
  const stopped = () => {
    player.pause()
    player.removeAttribute('src')
    player.load()
    opener?.focus()
  }
  triggers.forEach(trigger => {
    trigger.setAttribute('role', 'button')
    trigger.setAttribute('aria-label', 'Play studio showreel')
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.tabIndex = 0
    trigger.addEventListener('click', open)
    trigger.addEventListener('keydown', open)
  })
  close.addEventListener('click', dismiss)
  dialog.addEventListener('close', stopped)
  cleanups.push(() => {
    triggers.forEach(trigger => {
      trigger.removeEventListener('click', open)
      trigger.removeEventListener('keydown', open)
    })
    close.removeEventListener('click', dismiss)
    dialog.removeEventListener('close', stopped)
  })
}
