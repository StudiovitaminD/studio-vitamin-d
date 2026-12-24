import { useId, useRef, useState } from 'react'
import { gsap, useGSAP } from '../home/animations/gsap.js'

export function FaqAccordion({ question, answer }) {
  const id = useId()
  const item = useRef(null)
  const panel = useRef(null)
  const plus = useRef(null)
  const [open, setOpen] = useState(false)
  const { contextSafe } = useGSAP({ scope: item })

  const toggle = contextSafe(() => {
    const nextOpen = !open
    setOpen(nextOpen)

    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 0.36

    const options = { duration, ease: 'power2.inOut', overwrite: 'auto' }

    gsap.to(panel.current, {
      height: nextOpen ? 'auto' : 0,
      opacity: nextOpen ? 1 : 0,
      ...options,
    })
    gsap.to(plus.current, {
      scaleY: nextOpen ? 0 : 1,
      ...options,
    })
  })

  return (
    <div className="faq-item" ref={item}>
      <h2 className="faq-item__heading">
        <button
          type="button"
          id={`${id}-question`}
          className="faq-item__button"
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={toggle}
        >
          <span>{question}</span>
          <span className="faq-item__icon" aria-hidden="true">
            <span className="faq-item__icon-horizontal" />
            <span className="faq-item__icon-vertical" ref={plus} />
          </span>
        </button>
      </h2>

      <div
        id={`${id}-answer`}
        className="faq-item__panel"
        aria-hidden={!open}
        ref={panel}
      >
        <p className="faq-item__answer">{answer}</p>
      </div>
    </div>
  )
}
