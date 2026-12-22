import { useCallback, useEffect, useRef, useState } from 'react'
import heroAccent from '../../Assets/Mask group.svg'
import '../styles/our-story.css'

const imageRoot = 'https://framerusercontent.com/images/'

const founders = [
  { name: 'Ashwin Chikerur', role: 'Co-Founder', image: `${imageRoot}jdHZpa88mjVLgdhUg1orOFIflZk.webp?width=900`, href: '/ashwin' },
  { name: 'Parag Natekar', role: 'Co-Founder', image: `${imageRoot}4kH4eu2FqrUIDsqHkw9C1G6aj4.webp?width=900`, href: '/parag' },
]

const leaders = [
  ['Kedar', 'Graphic Lead', 'myCFMxUcSEv1PPV2PZkuC8QNmk.png'],
  ['Abhay', 'Communication Lead', 'kLYZ0DQbhCuYutpmIdW0Xf8zgvo.png'],
  ['Deepti', 'Tech Lead', '7Qffoa6mw0K3OTKdrwUyG9qlriU.png'],
  ['Madhura', 'HR Head', 'cn9gB3mY59PCEo0Jb8arQKTtM8.png'],
  ['Amar', 'VX Lead', 'QlA6rvi9H0NMONz81vw1cgX3Czk.png'],
  ['Archana', 'Tech Lead', 'l8yUpFIwcLfXrEJIB3KsgFrOU.png'],
  ['Manasi', 'Finance Head', '5Jvu4kVE9z2a6PGSQlnEl1XGiAM.png'],
  ['Amay', 'UX Lead', '1pztYWX64CdljXT7CGnDp9mWXPk.png'],
].map(([name, role, image]) => ({ name, role, image: `${imageRoot}${image}` }))

const team = [
  ['Aparna', 'Sr. UX Designer', 'A1wVUrk9k8C2FtX3TDioBLh1azo.png'],
  ['Kalidas', 'Sr. UX Designer', 'sBjYGQIAVKBtu4VcTkKDkcRxy8A.png'],
  ['Swarali', 'Sr. Visual Designer', 'OsIJyl2eFUCwrp3TEkEaG1yC4.png'],
  ['Anuja', 'Sr. Visual Designer', 'ldaSQNz9Lp6r0PfcPKIhUAlfUuA.png'],
  ['Parth', 'Sr. UX Designer', 'Jb224yfIUBlyHFHs1XvfpmMwyHo.png'],
  ['Jaydeep', 'Sr. Visual Designer', '9nA43UiV0lRAqdNNRXT1u1Uwps.png'],
  ['Pralhadsingh', 'Sr. UX Designer', 'HOKE5SkvY6Gu0BOLepjbVgxlP4.png'],
  ['Nandini', 'Visual Designer', 'QpmHy96f5FrXgohuTXz9pvm6Y.png'],
  ['Aliya', 'Business Development Executive', 'TksSNplSLvahMU6yX1gxtskmEo.png'],
  ['Kritika', 'Jr. UX Designer', '9oRxDq4D2Bl4mQawKWwppZlrLk.png'],
  ['Ruchi', 'Jr. UX Designer', 'gjXDZBym6Qxw001HAvjEJG978Y.png'],
  ['Mrunal', 'Jr. Visual Designer', 'pmIFIwIpiFShr5zC9c5vd20Eq4o.png'],
].map(([name, role, image]) => ({ name, role, image: `${imageRoot}${image}` }))

const values = [
  ['Meaningful Relationships', 'Be like a gardener - tending relations with empathy and care. Because true value and best work grows from trust and understanding.', '7a0uTnLddRS97TziTSrelCoEPE.png'],
  ['Process & Play', 'Approach like a master craftsmen—shaping ideas with intent, care and skill, yet always open to playful experimentation.', '7MwCvnow9p2403VzWjvoMw7mA.png'],
  ['Push Beyond & More', 'Seek new peaks, challenging ourselves to reach further and higher than before. Remember, our craft defines us.', 'FZiDQkg8bPMJS2zCuXWdKWVxAFw.png'],
  ['Collaboration & टीमवर्क', 'Work like a symphony orchestra—each of us masters our own instrument, but together we create something greater than the sum of our parts.', 'Xiv1Os8F53aKSolNPyyjBWp7mEg.png'],
  ['Integrity & Honesty', 'Stand like a lighthouse—steadfast, guiding others with transparency and authenticity, no matter the weather.', 'pKk5zq7QUQC1jPQUf2C0JwJXuuw.png'],
].map(([title, description, image]) => ({ title, description, image: `${imageRoot}${image}?width=800` }))

const cultureCarousels = [
  ['r2xWz2hyiFzSbazYNrcwrfuPrsQ.jpeg?width=1200', '2Ex9pqiukTucLwRDaxRB2czPGpk.jpeg?width=1200', 'OD7itoyPjDY1zX3gFLUIraRRA.jpeg?width=1200', 'gJISYv34KB9XLCBz2EXGZQ2Pyro.jpeg?width=1200', 'IxGrEQF3MqPGU2hBFIxyf4kJ58.jpeg?width=1200', 'qEowdvJAaBChxCAXDKGd7zgUJ0.jpeg?width=1200'],
  ['zTL8ciIIZGXIyyEIFt1OqqGatfs.jpg?width=1600', 'izGxWXRQBadu2clcU8DXZZXdU.jpg?width=1600'],
  ['tlD9C0HxmzyxSzok3li4A7u7rRw.jpeg?width=1200', 'GFyjG294H27p7B5FKS9BQP5mfgY.jpeg?width=1200', 'bKeI7Aze7kmn6dVQjAUqzdtY92A.jpeg?width=1200'],
  ['vLn311z9VDAHFeRTVrEOXvXQmok.jpg?width=1200', 'V02RxvLhFPDpRnQx1uXOFDlMk.jpeg?width=1200', 'cc2SGhQiFnikEooXO1ond4T8Y8.jpeg?width=1200', 'YEgBHnN2jCkmsvdZw1VJ3Zxo3Vc.jpeg?width=1200'],
  ['DoEk4o06LxGjlqsVJ7wbFeBM.jpeg?width=1200', 'cVlehtk67O5Sckcn8OvTSdKAno.jpeg?width=1200', 'dtMW7AaTWpzAHVOtD2nRvmrWzs4.jpeg?width=1200'],
  ['mHews6U5kEBEoxEv9hDkXmofg.jpg?width=1600', 'D96BTNCR7IBetVhqdpBjqweJvnY.jpg?width=1600', 'vqZWXQvYXKc2ESqfnpDqvcSLoo.jpeg?width=1200', 'W5LJKOiZYlBpb8spQE7zjYksBzU.jpeg?width=1200'],
].map((slides) => slides.map((image) => `${imageRoot}${image}`))

const biographies = {
  Kedar: 'An artist at heart, a sketchbook in hand, and design always on his mind.',
  Abhay: 'A thoughtful storyteller who turns everyday observations into clear and memorable communication.',
  Deepti: 'A systems thinker who brings calm, care, and curiosity to every technical challenge.',
  Madhura: 'The steady heart of the studio, creating the conditions for people and ideas to flourish.',
}

function PersonCard({ person, featured = false, onSelect }) {
  const cardClassName = `person-card ${featured ? 'person-card--featured' : ''} ${onSelect ? 'person-card--interactive' : ''} ${person.name === 'Amar' ? 'person-card--amar' : ''}`
  const cardContents = (
    <>
      <div className="person-card__image-wrap">
        <img src={person.image} alt={person.name} className="person-card__image" />
        {featured && (
          <div className="person-card__overlay">
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
            <span className="person-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 640 640">
                <path d="M342.6 41.4C330.1 28.9 309.8 28.9 297.3 41.4L169.3 169.4C156.8 181.9 156.8 202.2 169.3 214.7C181.8 227.2 202.1 227.2 214.6 214.7L288 141.3L288 576C288 593.7 302.3 608 320 608C337.7 608 352 593.7 352 576L352 141.3L425.4 214.7C437.9 227.2 458.2 227.2 470.7 214.7C483.2 202.2 483.2 181.9 470.7 169.4L342.7 41.4z" />
              </svg>
            </span>
          </div>
        )}
        {!featured && (
          <div className="person-card__overlay person-card__overlay--compact">
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
          </div>
        )}
      </div>
    </>
  )

  if (onSelect) {
    return <button type="button" className={cardClassName} onClick={() => onSelect(person)}>{cardContents}</button>
  }

  if (person.href) {
    return <a className={cardClassName} href={person.href} aria-label={`View ${person.name}'s profile`}>{cardContents}</a>
  }

  return <article className={cardClassName}>{cardContents}</article>
}

function ProfileModal({ person, onClose }) {
  return (
    <div className="profile-modal" role="presentation" onClick={onClose}>
      <section className="profile-modal__card" role="dialog" aria-modal="true" aria-label={`${person.name} profile`} onClick={(event) => event.stopPropagation()}>
        <button className="profile-modal__close" type="button" onClick={onClose} aria-label="Close profile">
          <span />
          <span />
        </button>
        <div className="profile-modal__image-wrap">
          <div className="profile-modal__image-background">
            <img src={person.image} alt={person.name} className="profile-modal__image" />
          </div>
        </div>
        <div className="profile-modal__details">
          <img className="profile-modal__shape" src={heroAccent} alt="" aria-hidden="true" />
          <div className="profile-modal__copy">
            <div className="profile-modal__identity"><h2>{person.name}</h2><p className="profile-modal__role">{person.role}</p></div>
            <p>{biographies[person.name] ?? 'A curious maker, collaborating with the Studio Vitamin-D team to craft thoughtful experiences that make an impact.'}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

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
        <div><dt>10+</dt><dd>Years</dd></div>
        <div><dt>35+</dt><dd>Designers</dd></div>
        <div><dt>200+</dt><dd>Projects</dd></div>
        <div><dt>10+</dt><dd>Domain</dd></div>
      </dl>
    </div>
  )
}

function ValuesCarousel() {
  const [carousel, setCarousel] = useState({ current: 0, leaving: null, entering: null, moving: false })
  const transitionTimeout = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => () => window.clearTimeout(transitionTimeout.current), [])

  const showValue = useCallback((nextIndex) => {
    setCarousel((previous) => {
      if (previous.leaving !== null || nextIndex === previous.current) return previous

      window.requestAnimationFrame(() => {
        setCarousel((current) => ({ ...current, moving: true }))
      })
      transitionTimeout.current = window.setTimeout(() => {
        setCarousel({ current: nextIndex, leaving: null, entering: null, moving: false })
      }, 820)

      return { current: previous.current, leaving: previous.current, entering: nextIndex, moving: false }
    })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const updateFromScroll = () => {
      const bounds = track.getBoundingClientRect()
      const travel = track.offsetHeight - window.innerHeight
      if (travel <= 0) return

      const progress = Math.min(1, Math.max(0, -bounds.top / travel))
      showValue(Math.min(values.length - 1, Math.floor(progress * values.length)))
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [showValue])

  const visibleIndexes = carousel.leaving === null ? [carousel.current] : [carousel.leaving, carousel.entering]
  const indicatedValue = carousel.entering ?? carousel.current

  return (
    <div className="values-sticky-track" ref={trackRef}>
      <div className="values-sticky-frame">
        <h2 id="values-title">values we value !</h2>
        <div className="values-carousel">
          <div className="values-carousel__rail" role="tablist" aria-label="Studio values">
            {values.map((item, index) => (
              <button
                key={item.title}
                className={index === indicatedValue ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={index === indicatedValue}
                aria-controls="value-slide"
                onClick={() => showValue(index)}
              >
                <span className="sr-only">Show {item.title}</span>
              </button>
            ))}
          </div>
          <div className="values-carousel__viewport" id="value-slide" role="tabpanel">
            {visibleIndexes.map((index) => {
              const value = values[index]
              const phase = carousel.leaving === null
                ? 'values-carousel__slide--current'
                : index === carousel.leaving
                  ? `values-carousel__slide--leaving${carousel.moving ? ' is-moving' : ''}`
                  : `values-carousel__slide--entering${carousel.moving ? ' is-moving' : ''}`

              return (
                <article className={`values-carousel__slide ${phase}`} key={`${value.title}-${phase}`}>
                  <div className="values-carousel__poster">
                    <img src={value.image} alt="" />
                  </div>
                  <div className="values-carousel__copy">
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export function OurStoryPage() {
  const [selectedPerson, setSelectedPerson] = useState(null)

  useEffect(() => {
    if (!selectedPerson) return undefined

    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [selectedPerson])

  return (
    <div className="our-story">
      <section className="story-hero" aria-labelledby="story-title">
        <div className="story-hero__copy">
          <h1 id="story-title">our story</h1>
          <p className="story-intro">
            From a quiet artist’s studio in 2014, Studio Vitamin D began with a simple idea to create work that truly matters. Over time, this humble start has grown into a global design agency with a clear mission, to <mark>craft experiences that spark joy</mark>, foster emotional connections, and deliver meaningful results for businesses and the world.
          </p>
        </div>
        <img className="story-hero__shape" src={heroAccent} alt="" aria-hidden="true" />
        <dl className="story-stats">
          <div><dt>10+</dt><dd>years</dd></div>
          <div><dt>35+</dt><dd>designers</dd></div>
          <div><dt>200+</dt><dd>projects</dd></div>
          <div><dt>10+</dt><dd>domains</dd></div>
          <div className="story-stats__note"><dd>and touched many lives...</dd></div>
        </dl>
      </section>

      <section className="story-team-section" aria-labelledby="team-title">
        <div className="story-section-heading">
          <h2 id="team-title">our team - the hearts and brains :)</h2>
        </div>

        <div className="story-subsection">
          <h3>the founders</h3>
          <div className="founder-grid">
            {founders.map((person) => <PersonCard key={person.name} person={person} featured />)}
          </div>
        </div>

        <div className="story-subsection">
          <h3>the leaders</h3>
          <div className="leader-grid">
            {leaders.map((person) => <PersonCard key={person.name} person={person} onSelect={setSelectedPerson} />)}
          </div>
        </div>

        <div className="story-subsection">
          <h3>the team</h3>
          <div className="team-grid">
            {team.map((person) => <PersonCard key={person.name} person={person} onSelect={setSelectedPerson} />)}
          </div>
        </div>
      </section>

      <section className="story-values" aria-labelledby="values-title">
        <ValuesCarousel />
      </section>

      <section className="story-culture" aria-label="Life at Vitamin-D">
        <CultureGallery />
      </section>
      {selectedPerson && <ProfileModal person={selectedPerson} onClose={() => setSelectedPerson(null)} />}
    </div>
  )
}
