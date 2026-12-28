import '../styles/careers.css'
import orangeVector from '../../Assets/orange Vector.svg'
import { ArtSlider } from '../components/ArtSlider.jsx'
import { CultureGallery } from '../components/CultureGallery.jsx'

const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSenyXYR4WogLkCqg7ahlzqT1AGzrZW_LIdo-SzxiPgURx0Ieg/viewform?usp=sf_link'
const imageRoot = 'https://framerusercontent.com/images/'

const roles = [
  { title: 'UX Designer', image: 'VHRgPAMAPabYnf7ej3uN2RoUKxc.png', alt: 'UX designer' },
  { title: 'Visual Designer', image: 'CV5EONUC88AyVhzQMkwUBKix92A.png', alt: 'Visual designer' },
  { title: 'Motion Designer', image: '2PHFDCduSowlKykgE0qUhdkmvA.png', alt: 'Motion designer' },
]

const benefits = [
  ['Work with Pros', 'Collaborate with a seasoned team that’s as sharp as they are supportive.'],
  ['Continuous learning', 'Studio-sponsored short courses and online learning to help you grow and refine your skills.'],
  ['Creative Playground', 'A space designed to spark ideas and bring them to life.'],
  ['Growth, Not Grind', 'Opportunities to learn, lead, and level up—minus the burnout.'],
  ['Culture That Clicks', 'No egos here—just energy, curiosity, and good vibes.'],
  ['Real Impact', 'See your work out in the world, making noise and making sense.'],
  ['Health Comes First', 'Comprehensive mediclaim to keep you covered and cared for.'],
]

const studioPhotos = [
  ['NWJuyWvnuJh4IZX0oUdLCoysqHQ.png', 'Studio Vitamin D'], ['B62mixJHpkOyJl7Ilg4w6JslA.png', 'Studio Vitamin D'], ['K9AdwA3Bau804ZJ2maN8Oul1A2c.png', 'Studio Vitamin D'],
  ['Tv7ML3iepZobOMgbS26NFWhmIs.png', 'Studio Vitamin D'], ['xI8JE3jKkowKE5tFBNsD7ovkfQ.png', 'Studio Vitamin D'], ['whII7utO5ba3p0QGm1cjFeZG9Y.png', 'Studio Vitamin D'],
]

export function CareersPage() {
  return (
    <div className="careers-page">
      <section className="careers-hero" aria-labelledby="careers-title">
        <div>
          <h1 id="careers-title">careers</h1>
          <p>At Studio Vitamin D, we believe in curiosity, creativity, and the power of collaboration to make a difference.</p>
          <p>Join us in shaping experiences that spark joy and create lasting impact.</p>
        </div>
        <div className="careers-hero__jobs" aria-label="Open roles">
          {roles.map((role) => (
            <a key={role.title} href={formUrl} target="_blank" rel="noreferrer" className="career-card">
              <img src={`${imageRoot}${role.image}?width=832`} alt={role.alt} />
              <svg aria-hidden="true" viewBox="0 0 640 640"><path d="M342.6 41.4C330.1 28.9 309.8 28.9 297.3 41.4L169.3 169.4C156.8 181.9 156.8 202.2 169.3 214.7C181.8 227.2 202.1 227.2 214.6 214.7L288 141.3L288 576C288 593.7 302.3 608 320 608C337.7 608 352 593.7 352 576L352 141.3L425.4 214.7C437.9 227.2 458.2 227.2 470.7 214.7C483.2 202.2 483.2 181.9 470.7 169.4L342.7 41.4z" /></svg>
            </a>
          ))}
        </div>
      </section>

      <section className="careers-why" aria-labelledby="careers-why-title">
        <img className="careers-why__accent" src={orangeVector} alt="" aria-hidden="true" />
        <h2 id="careers-why-title">why join us?</h2>
        <div className="careers-why__grid">
          {benefits.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="careers-studio" aria-label="Studio Vitamin D moments">
        <ArtSlider items={studioPhotos} label="Studio Vitamin D moments" />
      </section>

      <section className="story-culture careers-culture" aria-label="Life at Vitamin-D">
        <CultureGallery />
      </section>
    </div>
  )
}
