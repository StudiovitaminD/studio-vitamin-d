import { BackgroundImage } from './BackgroundImage.jsx'
import { CarouselFrame } from './CarouselFrame.jsx'

export function PhotoCarousel({ photos, gap = 0 }) {
  // One extra first image makes the final GSAP transition seamless.
  const slides = [...photos, photos[0]]
  return (
    <CarouselFrame kind="photo" gap={gap}>
      {slides.map(({ className, ...photo }, index) => (
        <li key={index} className="carousel-frame__item" aria-hidden={index !== 0}>
          <div className={className + ' photo-carousel__slide'}>
            <BackgroundImage {...photo} loading="lazy" />
          </div>
        </li>
      ))}
    </CarouselFrame>
  )
}
