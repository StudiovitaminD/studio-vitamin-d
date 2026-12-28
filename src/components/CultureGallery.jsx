import { studioStats } from '../data/studioStats.js'
import { useEffect, useRef, useState } from 'react'
import '../styles/our-story.css'

const imageRoot = 'https://framerusercontent.com/images/'

const cultureCarousels = [
  ['r2xWz2hyiFzSbazYNrcwrfuPrsQ.jpeg?width=1200', '2Ex9pqiukTucLwRDaxRB2czPGpk.jpeg?width=1200', 'OD7itoyPjDY1zX3gFLUIraRRA.jpeg?width=1200', 'gJISYv34KB9XLCBz2EXGZQ2Pyro.jpeg?width=1200', 'IxGrEQF3MqPGU2hBFIxyf4kJ58.jpeg?width=1200', 'qEowdvJAaBChxCAXDKGd7zgUJ0.jpeg?width=1200'],
  ['zTL8ciIIZGXIyyEIFt1OqqGatfs.jpg?width=1600', 'izGxWXRQBadu2clcU8DXZZXdU.jpg?width=1600'],
  ['tlD9C0HxmzyxSzok3li4A7u7rRw.jpeg?width=1200', 'GFyjG294H27p7B5FKS9BQP5mfgY.jpeg?width=1200', 'bKeI7Aze7kmn6dVQjAUqzdtY92A.jpeg?width=1200'],
  ['vLn311z9VDAHFeRTVrEOXvXQmok.jpg?width=1200', 'V02RxvLhFPDpRnQx1uXOFDlMk.jpeg?width=1200', 'cc2SGhQiFnikEooXO1ond4T8Y8.jpeg?width=1200', 'YEgBHnN2jCkmsvdZw1VJ3Zxo3Vc.jpeg?width=1200'],
  ['DoEk4o06LxGjlqsVJ7wbFeBM.jpeg?width=1200', 'cVlehtk67O5Sckcn8OvTSdKAno.jpeg?width=1200', 'dtMW7AaTWpzAHVOtD2nRvmrWzs4.jpeg?width=1200'],
  ['mHews6U5kEBEoxEv9hDkXmofg.jpg?width=1600', 'D96BTNCR7IBetVhqdpBjqweJvnY.jpg?width=1600', 'vqZWXQvYXKc2ESqfnpDqvcSLoo.jpeg?width=1200', 'W5LJKOiZYlBpb8spQE7zjYksBzU.jpeg?width=1200'],
].map((slides) => slides.map((image) => `${imageRoot}${image}`))

export function CultureGallery() {
  const [carouselState, setCarouselState] = useState(() => ({
    activeSlides: cultureCarousels.map(() => 0),
    leavingSlides: cultureCarousels.map(() => null),
  }))
  const [revealed, setRevealed] = useState(false)
  const galleryRef = useRef(null)

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setRevealed(true)
      observer.disconnect()
    }, { threshold: 0.12 })

    observer.observe(gallery)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!revealed) return undefined

    const intervalIds = []
    const timeoutIds = cultureCarousels.map((slides, index) => window.setTimeout(() => {
      const advanceSlide = () => {
        setCarouselState(({ activeSlides, leavingSlides }) => {
          const nextActiveSlides = [...activeSlides]
          const nextLeavingSlides = [...leavingSlides]
          nextLeavingSlides[index] = activeSlides[index]
          nextActiveSlides[index] = (activeSlides[index] + 1) % slides.length

          return { activeSlides: nextActiveSlides, leavingSlides: nextLeavingSlides }
        })
      }

      advanceSlide()
      intervalIds[index] = window.setInterval(advanceSlide, 5600)
    }, 4800 + (index * 650)))

    return () => {
      timeoutIds.forEach((id) => window.clearTimeout(id))
      intervalIds.forEach((id) => window.clearInterval(id))
    }
  }, [revealed])

  return (
    <div className="culture-grid" ref={galleryRef} data-revealed={revealed}>
      {cultureCarousels.map((slides, cardIndex) => (
        <div className="culture-tile" key={`culture-tile-${cardIndex}`}>
          {slides.map((image, imageIndex) => {
            const isActive = imageIndex === carouselState.activeSlides[cardIndex]
            const isLeaving = imageIndex === carouselState.leavingSlides[cardIndex] && !isActive
            const imageClassName = `culture-tile__image${isActive ? ' culture-tile__image--active' : ''}${isLeaving ? ' culture-tile__image--leaving' : ''}`

            return (
              <img
                key={image}
                src={image}
                alt={isActive ? `Studio Vitamin-D culture moment ${cardIndex + 1}` : ''}
                aria-hidden={!isActive}
                className={imageClassName}
              />
            )
          })}
        </div>
      ))}
      <dl className="culture-stat-card" aria-label="Studio Vitamin-D at a glance">
        {studioStats.map(({ value, label }) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}
      </dl>
    </div>
  )
}
