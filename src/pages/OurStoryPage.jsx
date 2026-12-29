import { useCallback, useEffect, useRef, useState } from 'react'
import { useHeaderHeight } from '../hooks/useHeaderHeight.js'
import '../styles/our-story.css'
import { CultureGallery } from '../components/CultureGallery.jsx'

export { CultureGallery } from '../components/CultureGallery.jsx'

const imageRoot = 'https://framerusercontent.com/images/'

const founders = [
  { name: 'Ashwin Chikerur', role: 'Co-Founder', image: `${imageRoot}jdHZpa88mjVLgdhUg1orOFIflZk.webp?width=900`, href: '/ashwin' },
  { name: 'Parag Natekar', role: 'Co-Founder', image: `${imageRoot}4kH4eu2FqrUIDsqHkw9C1G6aj4.webp?width=900`, href: '/parag' },
]

const makePeople = (items) => items.map(([name, role, image, bio, profileRole = role]) => ({
  name, role, image: `${imageRoot}${image}`, bio, profileRole,
}))

const leaders = makePeople([
  [
    'Kedar', 'Graphic Lead', 'myCFMxUcSEv1PPV2PZkuC8QNmk.png',
    'An artist at heart, a sketchbook in hand, and design always on his mind.',
  ],
  [
    'Abhay', 'Communication Lead', 'kLYZ0DQbhCuYutpmIdW0Xf8zgvo.png',
    'The multitasking maestro who juggles clients, deadlines, and ideas like a pro.',
  ],
  [
    'Amay', 'UX Lead', '7Qffoa6mw0K3OTKdrwUyG9qlriU.png',
    'Our all-rounder UX ace—balancing design, multitasking, and clients like a pro.',
  ],
  [
    'Amar', 'VX Lead', 'cn9gB3mY59PCEo0Jb8arQKTtM8.png',
    'The strategist with a funny bone—making design (and meetings) brighter.',
  ],
  [
    'Deepti', 'Tech Lead', 'QlA6rvi9H0NMONz81vw1cgX3Czk.png',
    'The tech lead who talks a mile a minute—but always makes sense.',
  ],
  [
    'Archana', 'Tech Lead', 'l8yUpFIwcLfXrEJIB3KsgFrOU.png',
    'A highly experienced, focused developer—hands-on and secretly an artist in code.',
  ],
  [
    'Madhura', 'HR Head', '5Jvu4kVE9z2a6PGSQlnEl1XGiAM.png',
    'The HR ninja who runs the show with a smile (and an eye on everything).',
  ],
  [
    'Mansi', 'Finance Head', '1pztYWX64CdljXT7CGnDp9mWXPk.png',
    'The one who keeps the numbers in line so the creatives can color outside them.',
  ],
])

// The live page repeats some bios. The optional fifth field overrides only the popup subtitle.
const team = makePeople([
  [
    'Aparna', 'Sr. UX Designer', 'A1wVUrk9k8C2FtX3TDioBLh1azo.png',
    'Witty, thoughtful, and a UX designer who writes like a poet.',
  ],
  [
    'Kalidas', 'Sr. UX Designer', 'sBjYGQIAVKBtu4VcTkKDkcRxy8A.png',
    'The all-rounder who brings AI smarts into UX magic.',
  ],
  [
    'Swarali', 'Sr. Visual Designer', 'OsIJyl2eFUCwrp3TEkEaG1yC4.png',
    'The all-rounder who brings AI smarts into UX magic.',
  ],
  [
    'Anuja', 'Sr. Visual Designer', 'ldaSQNz9Lp6r0PfcPKIhUAlfUuA.png',
    'Quiet in conversations but expressive through designs & illustrations',
  ],
  [
    'Parth', 'Sr. UX Designer', 'Jb224yfIUBlyHFHs1XvfpmMwyHo.png',
    'The all-rounder who brings AI smarts into UX magic.',
  ],
  [
    'Jaydeep', 'Sr. Visual Designer', '9nA43UiV0lRAqdNNRXT1u1Uwps.png',
    'The silent assassin—effective, precise, and always on point.',
  ],
  [
    'Pralhadsingh', 'Sr. UX Designer', 'HOKE5SkvY6Gu0BOLepjbVgxlP4.png',
    'High-energy UXer who bats for users like he bats in cricket.',
  ],
  [
    'Kritika', 'Jr. UX Designer', 'QpmHy96f5FrXgohuTXz9pvm6Y.png',
    'The fresh face of UX, learning fast.',
  ],
  [
    'Ruchi', 'Jr. UX Designer', 'TksSNplSLvahMU6yX1gxtskmEo.png',
    'Witty, thoughtful, and a UX designer who writes like a poet.',
    'A designer who makes AI behave beautifully and design feels a little more magical.',
  ],
  [
    'Siddhesh', 'Jr. UX Designer', '9oRxDq4D2Bl4mQawKWwppZlrLk.png',
    'Designing Experiences. Automating Growth. Building with AI.',
  ],
  [
    'Mrunal', 'Jr. Visual Designer', 'gjXDZBym6Qxw001HAvjEJG978Y.png',
    'Quiet on the outside, bold in her designs.',
  ],
  [
    'Purwakshi', 'Jr. Visual Designer', 'pmIFIwIpiFShr5zC9c5vd20Eq4o.png',
    'Small in size, giant in persistence (and pixels).',
  ],
  [
    'Saloni', 'Jr. Visual Designer', 'gqVy0DTsRnDHoy4KnvhxFhE2Ue8.png',
    'The design ninja—silent but deadly with her visuals.',
  ],
  [
    'Meenu', 'Jr. Developer', '9BaJMLHjkSzqMCKsz7YqDrS9nU.png',
    'The fast learner who’s coding her way up in no time.',
  ],
  [
    'Shourya', 'Jr. Visual Designer', 'cBYUxDt17zVMoXQzzD7NtiXYEA.png',
    'The attentive and super-fast graphic designer who brings theatre vibes, artistic soul, and city explorations to life through beautiful visuals.',
  ],
  [
    'Neha', 'Jr. Visual Designer', 'LiQE7n9qp9WYRbJvDJp9IwoJB8g.png',
    'Part graphic designer, part illustrator, full-time food enthusiast. Always doodling, and looking for good food.',
  ],
])

const collaborators = makePeople([
  [
    'Dhananjay', 'Animation Director', 'k0OEmIXIxhQJJ5287fiH7oYq8.png',
    'A passionate storyteller, visual thinker, and ideator who brings imagination to life through the art of animation.',
  ],
  [
    'Dhiraj', 'Film Maker', 'JPJXuLv7T7bRBtVDPvhT2wT7Zs.png',
    'With a keen eye for real-life stories, he excels at directing and orchestrating full-scale productions.',
  ],
  [
    'Vineet', 'AR/ VR Expert', 's1Cc5HLHRPr0bTd1EnVHgGg5dA.png',
    'A creative technologist and problem-solver who transforms ideas into immersive AR/VR experiences.',
  ],
])

const values = [
  ['Meaningful Relationships', 'Be like a gardener - tending relations with empathy and care. Because true value and best work grows from trust and understanding.', '7a0uTnLddRS97TziTSrelCoEPE.png'],
  ['Process & Play', 'Approach like a master craftsmen—shaping ideas with intent, care and skill, yet always open to playful experimentation.', '7MwCvnow9p2403VzWjvoMw7mA.png'],
  ['Push Beyond & More', 'Seek new peaks, challenging ourselves to reach further and higher than before. Remember, our craft defines us.', 'FZiDQkg8bPMJS2zCuXWdKWVxAFw.png'],
  ['Collaboration & टीमवर्क', 'Work like a symphony orchestra—each of us masters our own instrument, but together we create something greater than the sum of our parts.', 'Xiv1Os8F53aKSolNPyyjBWp7mEg.png'],
  ['Integrity & Honesty', 'Stand like a lighthouse—steadfast, guiding others with transparency and authenticity, no matter the weather.', 'pKk5zq7QUQC1jPQUf2C0JwJXuuw.png'],
].map(([title, description, image]) => ({ title, description, image: `${imageRoot}${image}?width=800` }))

function PersonCard({ person, featured = false, onSelect }) {
  const cardClassName = `person-card ${featured ? 'person-card--featured' : ''} ${onSelect ? 'person-card--interactive' : ''}`
  const cardContents = (
    <>
      <div className="person-card__image-wrap">
        <img src={person.image} alt="" loading="lazy" decoding="async" className="person-card__image" />
        {featured && (
          <div className="person-card__overlay">
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
            <span className="person-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 25" fill="none" aria-hidden="true">
                <path d="M20.037 3.656C18.189 5.352 15.366 8.105 10.724 12.728S4.588 19.049 1.468 22.15L1 22.685M6 3H20.627C20.55 5.8 20.5 9.2 20.627 12.116L20.627 17.578" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
    return <button type="button" className={cardClassName} aria-haspopup="dialog" onClick={() => onSelect(person)}>{cardContents}</button>
  }

  if (person.href) {
    return <a className={cardClassName} href={person.href} aria-label={`View ${person.name}'s profile`}>{cardContents}</a>
  }

  return <article className={cardClassName}>{cardContents}</article>
}

function ProfileModal({ person, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus({ preventScroll: true })
    }
  }, [onClose])
  return (
    <div className="profile-modal" role="presentation" onClick={onClose}>
      <section className="profile-modal__card" role="dialog" aria-modal="true" aria-labelledby="profile-name" aria-describedby="profile-role profile-bio" onClick={(event) => event.stopPropagation()}>
        <button className="profile-modal__close" ref={closeRef} type="button" onClick={onClose} aria-label="Close profile">
          <span />
          <span />
        </button>
        <div className="profile-modal__image-wrap">
          <img src={person.image} alt="" className="profile-modal__image" />
        </div>
        <div className="profile-modal__details">
          <span className="profile-modal__shape" aria-hidden="true" />
          <div className="profile-modal__identity">
            <h2 id="profile-name">{person.name}</h2>
            <p id="profile-role" className="profile-modal__role">{person.profileRole}</p>
          </div>
          <p id="profile-bio" className="profile-modal__bio">{person.bio}</p>
        </div>
      </section>
    </div>
  )
}

function ValuesCarousel() {
  const [carousel, setCarousel] = useState({ current: 0, leaving: null, entering: null, moving: false })
  const transitionTimeout = useRef(null)
  const transitionFrame = useRef(null)
  const currentIndex = useRef(0)
  const trackRef = useRef(null)

  useEffect(() => () => {
    window.clearTimeout(transitionTimeout.current)
    window.cancelAnimationFrame(transitionFrame.current)
  }, [])

  const showValue = useCallback((nextIndex) => {
    if (nextIndex === currentIndex.current) return
    const previousIndex = currentIndex.current
    currentIndex.current = nextIndex
    window.clearTimeout(transitionTimeout.current)
    window.cancelAnimationFrame(transitionFrame.current)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCarousel({ current: nextIndex, leaving: null, entering: null, moving: false })
      return
    }

    setCarousel({ current: previousIndex, leaving: previousIndex, entering: nextIndex, moving: false })
    transitionFrame.current = window.requestAnimationFrame(() => {
      transitionFrame.current = window.requestAnimationFrame(() => {
        setCarousel((current) => ({ ...current, moving: true }))
      })
    })
    transitionTimeout.current = window.setTimeout(() => {
      setCarousel({ current: nextIndex, leaving: null, entering: null, moving: false })
    }, 820)
  }, [])

  const getScrollTravel = useCallback(() => {
    const track = trackRef.current
    if (!track) return 0
    const frame = track.firstElementChild
    const top = Number.parseFloat(getComputedStyle(frame).top) || 0
    return Math.max(0, track.offsetHeight - frame.offsetHeight + top)
  }, [])

  const goToValue = useCallback((nextIndex) => {
    const track = trackRef.current
    const travel = getScrollTravel()
    if (track && travel > 0) {
      const top = Number.parseFloat(getComputedStyle(track.firstElementChild).top) || 0
      const start = window.scrollY + track.getBoundingClientRect().top - top
      window.scrollTo({
        top: start + travel * ((nextIndex + 0.5) / values.length),
        behavior: 'instant',
      })
    }
    showValue(nextIndex)
  }, [getScrollTravel, showValue])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const updateFromScroll = () => {
      const travel = getScrollTravel()
      if (travel <= 0) return
      const top = Number.parseFloat(getComputedStyle(track.firstElementChild).top) || 0
      const progress = Math.min(1, Math.max(0, (top - track.getBoundingClientRect().top) / travel))
      showValue(Math.min(values.length - 1, Math.floor(progress * values.length)))
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [getScrollTravel, showValue])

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
                onClick={() => goToValue(index)}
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
                <article className={`values-carousel__slide ${phase}`} key={value.title} aria-hidden={index !== indicatedValue}>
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
  const storyRef = useRef(null)
  const closeProfile = useCallback(() => setSelectedPerson(null), [])
  useHeaderHeight(storyRef, '--story-header-height')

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
    <div className="our-story" ref={storyRef}>
      <section className="story-hero" aria-labelledby="story-title">
        <div className="story-hero__copy">
          <h1 id="story-title">our story</h1>
          <p className="story-intro">
            From a quiet artist’s studio in 2014, Studio Vitamin D began with a simple idea to create work that truly matters. Over time, this humble start has grown into a global design agency with a clear mission, to <mark>craft experiences that spark joy</mark>, foster emotional connections, and deliver meaningful results for businesses and the world.
          </p>
        </div>
        <span className="story-hero__shape" aria-hidden="true" />
        <dl className="story-stats">
          <div className="story-stats__years"><dt>10+</dt><dd>years</dd></div>
          <div><dt>35+</dt><dd>designers</dd></div>
          <div><dt>200+</dt><dd>projects</dd></div>
          <div><dt>10+</dt><dd>Domains</dd></div>
          <div className="story-stats__note"><dt className="sr-only">Additional impact</dt><dd>and touched many lives...</dd></div>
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
        <div className="story-subsection">
          <h3>collaborators</h3>
          <div className="team-grid">
            {collaborators.map((person) => <PersonCard key={person.name} person={person} onSelect={setSelectedPerson} />)}
          </div>
        </div>
      </section>

      <section className="story-values" aria-labelledby="values-title">
        <ValuesCarousel />
      </section>

      <section className="story-culture" aria-label="Life at Vitamin-D">
        <CultureGallery />
      </section>
      {selectedPerson && <ProfileModal person={selectedPerson} onClose={closeProfile} />}
    </div>
  )
}
