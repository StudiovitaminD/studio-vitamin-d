import { useEffect, useRef } from 'react'
import { FaqAccordion } from './FaqAccordion.jsx'
import { faqs, faqSchema } from './faqData.js'
import orangeVector from '../../../Assets/orange Vector.svg'
import './faq.css'

export function FaqPage() {
  const page = useRef(null)

  useEffect(() => {
    const title = document.title
    const meta = document.querySelector('meta[name="description"]')
    const description = meta?.content

    document.title = 'FAQs | UI/UX, Branding & Product Design Agency in Pune'
    if (meta) {
      meta.content = 'Explore FAQs about Studio Vitamin D’s UI/UX design, branding, product strategy, web development, and digital experiences for businesses in India and beyond.'
    }

    return () => {
      document.title = title
      if (meta) meta.content = description
    }
  }, [])

  useEffect(() => {
    // The shared sticky header occupies document space, unlike the Framer header.
    const header = document.querySelector('.site-header')
    if (!header || !page.current) return

    const update = () => page.current?.style.setProperty('--faq-header-height', `${header.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)

    return () => observer.disconnect()
  }, [])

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

      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </div>
  )
}
