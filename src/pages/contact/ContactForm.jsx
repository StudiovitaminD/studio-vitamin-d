import { useRef, useState } from 'react'
import { contactDetails, contactFields, submitContactEnquiry } from './contactData.js'

const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim()

export function ContactForm() {
  const [status, setStatus] = useState('idle')
  const submitting = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return
    if (!endpoint) {
      setStatus('unconfigured')
      return
    }

    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(
      contactFields.map(({ name }) => [name, String(data.get(name) ?? '').trim()]),
    )

    for (const field of contactFields) {
      if (field.required && !values[field.name]) {
        const input = form.elements.namedItem(field.name)
        input.setCustomValidity('Please enter a value.')
        input.reportValidity()
        return
      }
    }

    submitting.current = true
    setStatus('sending')
    try {
      await submitContactEnquiry(endpoint, values)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
      <div className="contact-form__fields">
        {contactFields.filter(field => !field.hidden).map(({ name, label, multiline, hidden, ...props }) => {
          const id = `contact-${name}`
          const Tag = multiline ? 'textarea' : 'input'
          return (
            <div className={`contact-field${multiline ? ' contact-field--wide' : ''}`} key={name}>
              <label htmlFor={id} className="contact-field__label">{label}</label>
              <Tag
                id={id}
                name={name}
                placeholder={label}
                {...props}
                {...(multiline ? { rows: 5 } : {})}
                onInput={event => event.currentTarget.setCustomValidity('')}
              />
            </div>
          )
        })}
      </div>

      <button type="submit" className="contact-submit" disabled={status === 'sending'}>
        <span className="contact-submit__arrow" aria-hidden="true" />
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </button>

      <div className="contact-form__status" role="status" aria-live="polite">
        {status === 'unconfigured' && <>Online enquiries are not available yet. Please email <a href={`mailto:${contactDetails.projectEmail}`}>{contactDetails.projectEmail}</a>.</>}
        {status === 'success' && 'Thank you for getting in touch! Your enquiry has been submitted.'}
        {status === 'error' && <>We could not submit your enquiry. Please try again or email <a href={`mailto:${contactDetails.projectEmail}`}>{contactDetails.projectEmail}</a>.</>}
      </div>
    </form>
  )
}
