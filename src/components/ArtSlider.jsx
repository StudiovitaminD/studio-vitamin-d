import { useRef, useState } from 'react'
import '../styles/ashwin.css'

const imageRoot = 'https://framerusercontent.com/images/'

export function ArtSlider({ items, label }) {
  const railRef = useRef(null)
  const [canGoBack, setCanGoBack] = useState(false)

  function scrollForward() {
    railRef.current?.scrollBy({ left: railRef.current.clientWidth * 0.85, behavior: 'smooth' })
  }

  function scrollBackward() {
    railRef.current?.scrollBy({ left: -(railRef.current.clientWidth * 0.85), behavior: 'smooth' })
  }

  return (
    <div className="art-slider">
      <div className="ashwin-art__rail" ref={railRef} aria-label={label} onScroll={(event) => setCanGoBack(event.currentTarget.scrollLeft > 8)}>
        {items.map(([image, caption]) => (
          <figure className="ashwin-art__card" key={image}>
            <img src={`${imageRoot}${image}?width=1280`} alt={caption} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      {canGoBack && (
        <button className="art-slider__previous" type="button" onClick={scrollBackward} aria-label={`Show previous ${label} image`}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320zM335 199C344.4 189.6 359.6 189.6 368.9 199C378.2 208.4 378.3 223.6 368.9 232.9L281.9 319.9L368.9 406.9C378.3 416.3 378.3 431.5 368.9 440.8C359.5 450.1 344.3 450.2 335 440.8L231 337C221.6 327.6 221.6 312.4 231 303.1L335 199z" /></svg>
        </button>
      )}
      <button className="art-slider__next" type="button" onClick={scrollForward} aria-label={`Show next ${label} image`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path d="M64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM305 441C295.6 450.4 280.4 450.4 271.1 441C261.8 431.6 261.7 416.4 271.1 407.1L358.1 320.1L271.1 233.1C261.7 223.7 261.7 208.5 271.1 199.2C280.5 189.9 295.7 189.8 305 199.2L409 303C418.4 312.4 418.4 327.6 409 336.9L305 441z" /></svg>
      </button>
    </div>
  )
}
