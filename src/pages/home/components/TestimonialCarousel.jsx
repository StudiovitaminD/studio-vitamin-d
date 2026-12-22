import { testimonials } from '../data/clients.js'
import { BackgroundImage } from './BackgroundImage.jsx'
import { CarouselFrame } from './CarouselFrame.jsx'

function TestimonialCard({ testimonial }) {
  const { quote, detail, name, role, href, image } = testimonial
  return (
    <div className="testimonial-card">
      <div className="testimonial-card__body">
        <div className="testimonial-card__quote">
          <div className="testimonial-card__copy" data-framer-component-type="RichTextContainer">
            <p className="framer-text testimonial-card__lead" dir="auto">{quote}</p>
          </div>
          {detail && (
            <div className="testimonial-card__copy" data-framer-component-type="RichTextContainer">
              <p className="framer-text testimonial-card__detail" dir="auto">{detail}</p>
            </div>
          )}
        </div>
        <a className="testimonial-card__author" href={href} target="_blank" rel="noopener noreferrer">
          <div className="testimonial-card__avatar">
            <BackgroundImage {...image} loading="lazy" />
          </div>
          <div className="testimonial-card__name" data-framer-component-type="RichTextContainer">
            <p className="framer-text testimonial-card__detail" dir="auto">{name}<br className="framer-text" />{role}</p>
          </div>
        </a>
      </div>
    </div>
  )
}

export function TestimonialCarousel({ mobile = false }) {
  return (
    <CarouselFrame kind="testimonial" gap={mobile ? 20 : 0} padding={mobile ? 16 : 0}>
      {testimonials.map((testimonial, index) => (
        <li
          className="carousel-frame__item"
          key={testimonial.href}
          data-vd-testimonial-item="true"
          aria-hidden={index !== 0}
          inert={index !== 0}
        >
          <TestimonialCard testimonial={testimonial} />
        </li>
      ))}
    </CarouselFrame>
  )
}
