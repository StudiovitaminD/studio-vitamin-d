import { useRef } from 'react'
import './hero-info.css'

const designSpectrum = [
  ['Delight', 'Impact'],
  ['Art', 'Design'],
  ['Heart', 'Brain'],
  ['Creativity', 'Strategy'],
  ['Empathy', 'Analytics'],
  ['Aesthetics', 'Functionality'],
]

export function HeroInfoTrigger({ className, onOpen }) {
  return (
    <button
      type="button"
      className={`${className} hero-info-trigger`}
      aria-label="About Crafting Delight, Delivering Impact"
      aria-haspopup="dialog"
      aria-controls="hero-info-dialog"
      onClick={onOpen}
    >
      <img src="/assets/kEKiQHWoQeEog4MRmqf0UAy7KxU-b7436277.png" alt="" />
    </button>
  )
}

export function HeroInfoDialog({ dialogRef }) {
  const pointerStartedOutside = useRef(false)

  return (
    <dialog
      ref={dialogRef}
      id="hero-info-dialog"
      className="hero-info-dialog"
      aria-label="Crafting Delight. Delivering Impact."
      onPointerDown={event => {
        pointerStartedOutside.current = event.target === event.currentTarget
      }}
      onClick={event => {
        if (pointerStartedOutside.current && event.target === event.currentTarget) {
          event.currentTarget.close()
        }
        pointerStartedOutside.current = false
      }}
    >
      <div className="hero-info-dialog__panel">
        <button
          type="button"
          className="hero-info-dialog__close"
          aria-label="Close information"
          autoFocus
          onClick={() => dialogRef.current.close()}
        >
          <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
            <path d="M6 6L26 26M26 6L6 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="hero-info-dialog__copy">
          <p>Back in 2014, we set out on a mission to create design experiences that spark joy and foster emotional connections (Delight) but also drive real results to businesses and the world (Impact)</p>
          <p>We love design as a Spectrum.<br />We believe best experiences comes from a happy mix of -</p>
        </div>

        <ul className="hero-info-dialog__spectrum">
          {designSpectrum.map(([left, right]) => (
            <li key={left}><span>{left}</span><span>{right}</span></li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

export function useHeroInfo() {
  const dialogRef = useRef(null)

  function openInfo(event) {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return

    const trigger = event.currentTarget.getBoundingClientRect()
    dialog.style.setProperty('--info-anchor-x', `${trigger.right + 56}px`)
    dialog.style.setProperty('--info-anchor-y', `${trigger.top + trigger.height / 2 - 16}px`)
    dialog.showModal()
  }

  return { dialogRef, openInfo }
}
