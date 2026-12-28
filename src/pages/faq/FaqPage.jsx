import { useRef } from 'react'
import { useHeaderHeight } from '../../hooks/useHeaderHeight.js'
import { FaqAccordion } from './FaqAccordion.jsx'
import { faqs } from './faqData.js'
import orangeVector from '../../../Assets/orange Vector.svg'
import './faq.css'

export function FaqPage() {
  const page = useRef(null)

  useHeaderHeight(page, '--faq-header-height')

  return (
    <div className="faq-page" ref={page}>
      <h1>FAQ's</h1>

      <div className="faq-page__body">
        <img className="faq-page__pattern" src={orangeVector} alt="" aria-hidden="true" />
        <div className="faq-page__list">
          {faqs.map(faq => (
            <FaqAccordion key={faq.question} {...faq} />
          ))}
        </div>
      </div>

    </div>
  )
}
