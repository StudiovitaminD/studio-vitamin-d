import { useRef } from 'react'
import { useHeaderHeight } from '../../hooks/useHeaderHeight.js'
import { FaqAccordion } from '../faq/FaqAccordion.jsx'
import { policyIntro, policySections } from './privacyPolicyData.js'
import orangeVector from '../../../Assets/orange Vector.svg'
import '../faq/faq.css'
import './privacy-policy.css'

export function PrivacyPolicyPage() {
  const page = useRef(null)

  useHeaderHeight(page, '--privacy-header-height')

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
