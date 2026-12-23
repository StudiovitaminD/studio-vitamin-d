import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../home/animations/gsap.js'
import { ContactForm } from './ContactForm.jsx'
import { contactDetails } from './contactData.js'
import orangeVector from '../../../Assets/orange Vector.svg'
import './contact.css'

export function ContactPage() {
  const page = useRef(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Contact Vitamin D Studio | Strategic Design Agency in Pune – UX/UI & Branding'
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.content
    if (meta) meta.content = 'Contact Studio Vitamin D in Pune for design, branding and digital product enquiries.'
    return () => {
      document.title = previousTitle
      if (meta) meta.content = previousDescription
    }
  }, [])

  useEffect(() => {
    // The original navigation is fixed; our shared navigation is sticky and
    // takes up space in the document. Align the page to the original top offset.
    const header = document.querySelector('.site-header')
    if (!header || !page.current) return
    const update = () => page.current?.style.setProperty('--contact-header-height', `${header.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-contact-heading]', {
        autoAlpha: 0,
        y: 20,
        duration: .7,
        ease: 'power3.out',
        clearProps: 'opacity,visibility,transform',
      })
    }, page.current)
    return () => media.revert()
  }, { scope: page })

  return (
    <div className="contact-page" ref={page}>
      <h1 data-contact-heading>contact</h1>

      <div className="contact-page__body">
        <img src={orangeVector} alt="" aria-hidden="true" className="contact-pattern" />
        <div className="contact-page__grid">
          <section className="contact-enquiry" aria-labelledby="contact-enquiry-title">
            <div className="contact-enquiry__heading">
              <h2 id="contact-enquiry-title">let’s talk</h2>
              <a className="contact-join" href={contactDetails.careersForm} target="_blank" rel="noreferrer">join us</a>
            </div>
            <ContactForm />
          </section>

          <section className="contact-visit" aria-labelledby="contact-visit-title">
            <div className="contact-visit__intro">
              <h2 id="contact-visit-title">happy to host you over tea !</h2>
              <address>
                {contactDetails.company}<br />
                {contactDetails.address[0]}<br />
                {contactDetails.address[1]}
              </address>
            </div>

            <dl className="contact-emails">
              <div>
                <dt>Project Enquiry :</dt>
                <dd><a href={`mailto:${contactDetails.projectEmail}`}>{contactDetails.projectEmail}</a></dd>
              </div>
              <div>
                <dt>Career Enquiry :</dt>
                <dd><a href={`mailto:${contactDetails.careerEmail}`}>{contactDetails.careerEmail}</a></dd>
              </div>
            </dl>

            <iframe
              className="contact-map"
              src={contactDetails.mapUrl}
              title="Studio Vitamin D office location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </section>
        </div>
      </div>
    </div>
  )
}
