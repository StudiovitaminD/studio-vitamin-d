// Shared viewport/track. GSAP owns movement; this component owns markup.
export function CarouselFrame({ kind, gap = 0, padding = 0, children }) {
  const isTestimonial = kind === 'testimonial'
  return (
    <section
      className="carousel-frame"
      data-vd-carousel="true"
      data-vd-slider={isTestimonial ? 'true' : undefined}
      data-vd-photo-carousel={!isTestimonial ? 'true' : undefined}
      style={{ '--carousel-gap': gap + 'px', '--carousel-padding': padding + 'px' }}
    >
      <div className="carousel-frame__viewport">
        <ul className="carousel-frame__track" draggable={isTestimonial ? false : undefined}>
          {children}
        </ul>
      </div>
    </section>
  )
}
