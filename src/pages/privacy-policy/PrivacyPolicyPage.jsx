import { useEffect, useRef } from 'react'
import { FaqAccordion } from '../faq/FaqAccordion.jsx'
import { policyIntro, policySections } from './privacyPolicyData.js'
import orangeVector from '../../../Assets/orange Vector.svg'
import '../faq/faq.css'
import './privacy-policy.css'

export function PrivacyPolicyPage() {
  const page = useRef(null)

  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.content

    document.title = 'Privacy Policy | Studio Vitamin D'
    if (meta) {
      meta.content = 'Read Studio Vitamin D’s privacy policy to understand how we collect, use, store and protect your personal information when using our website and services.'
    }

    return () => {
      document.title = previousTitle
      if (meta) meta.content = previousDescription
    }
  }, [])

  useEffect(() => {
    const header = document.querySelector('.site-header')
    if (!header || !page.current) return

    // Account for the shared sticky header, which is in the document flow.
    const update = () => page.current?.style.setProperty('--privacy-header-height', `${header.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="privacy-page" ref={page} aria-labelledby="privacy-title">
      <section className="privacy-hero" aria-labelledby="privacy-title">
        <div className="privacy-hero__heading">
          <p className="privacy-hero__label">policies</p>
          <h1 id="privacy-title">privacy policy</h1>
        </div>

        <div className="privacy-hero__intro">
          {policyIntro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <img className="privacy-hero__pattern" src={orangeVector} alt="" aria-hidden="true" />
      </section>

      <section className="privacy-sections" aria-label="Privacy policy details">
        {policySections.map(section => (
          <FaqAccordion key={section.question} {...section} />
        ))}
      </section>
    </article>
  )
}
