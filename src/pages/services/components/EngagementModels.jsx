import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../home/animations/gsap.js'
import { engagementModels } from '../data/engagement.js'

export function EngagementModels() {
  const [active, setActive] = useState(0)
  const section = useRef(null)
  const tabs = useRef([])

  useGSAP(() => {
    const panel = section.current.querySelector('[role="tabpanel"]:not([hidden])')
    if (!panel) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(panel.children, { autoAlpha: 0, y: 12 }, {
        autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08,
        ease: 'power2.out', clearProps: 'opacity,visibility,transform',
      })
    })
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, { scope: section, dependencies: [active], revertOnUpdate: true })

  function onKeyDown(event, index) {
    const count = engagementModels.length
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="engagement-models" ref={section} aria-labelledby="engagement-heading">
      <h2 id="engagement-heading">engagement model</h2>
      <div className="engagement-models__tabs" role="tablist" aria-label="Engagement models">
        {engagementModels.map(({ id, title }, index) => (
          <button
            key={id}
            ref={el => { tabs.current[index] = el }}
            type="button"
            id={`tab-${id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`panel-${id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => onKeyDown(event, index)}
          >{title}</button>
        ))}
      </div>
      {engagementModels.map(({ id, description, steps, pricing, bestFor }, index) => (
        <div
          key={id}
          id={`panel-${id}`}
          className="engagement-models__panel"
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          hidden={active !== index}
          tabIndex={0}
        >
          <div className="engagement-models__copy">
            <p>{description}</p>
            {pricing && <p className="engagement-models__pricing">{pricing}</p>}
            <ul className={pricing ? 'engagement-models__steps engagement-models__steps--bulleted' : 'engagement-models__steps'}>
              {steps.map(step => <li key={step}>{step}</li>)}
            </ul>
          </div>
          <aside className="engagement-models__best">
            <h3>Best for</h3>
            <p>{bestFor}</p>
          </aside>
        </div>
      ))}
    </section>
  )
}
