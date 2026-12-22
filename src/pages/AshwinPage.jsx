import '../styles/ashwin.css'
import heroAccent from '../../Assets/Mask group.svg'
import { ArtSlider } from '../components/ArtSlider.jsx'

const imageRoot = 'https://framerusercontent.com/images/'

const sketches = [
  ['fFi2BpoDrJQRyP0S7V7ICUPtk.jpeg', 'The municipality Bldg in Panjim, Goa'],
  ['YFfbXADny6HyXuHYmyBqg3iCUJ0.jpeg', 'A fine morning at the mighty & magnificent erotic temples of Khajuraho!'],
  ['a0LKuoQL4ZIOC0UBAYOHIeasI.jpeg', 'Celebrating the Blue city - Jodhpur of Rajasthan - a symphony of colors & melody!'],
  ['MjcAljpZ96FFJ5JZESDxNUsJU.jpeg', 'The beautiful fort that is the centrepiece of heritage city of Jaisalmer, Rajasthan.'],
  ['m2KxPmmM88H5YAWJSSYFlQ4aM.jpeg', 'A vibrant beautiful mess at a Dockyard - painted with fellow sketchers at Phuket 2025'],
  ['cZCPeR5TPscArE47VcDRZuaJPs.jpeg', 'The tall towering structure of Deccan college, Pune'],
  ['ZnEIl6qtERPyK6VCrEaCJSO3g.jpeg', 'A Chinese shrine tucked in beautiful heritage town of Georgetown, Penang Bay'],
  ['NRWWa0iz4oLbdDeyFi412EEXKs.jpeg', 'A colourful ode, a celebration of colors, a ballad for fabulous Goa'],
]

export function AshwinPage() {
  return (
    <div className="ashwin-page">
      <section className="ashwin-hero" aria-labelledby="ashwin-title">
        <div className="ashwin-hero__portrait">
          <img src={`${imageRoot}V9r9p2MjfMTKT0m5X3mlRetL1U.png?width=900`} alt="Ashwin Chikerur" />
        </div>
        <div className="ashwin-hero__content">
          <div>
            <p className="ashwin-hero__eyebrow">Co-founder</p>
            <h1 id="ashwin-title">Ashwin Chikerur</h1>
            <p className="ashwin-hero__quote">Work with a designer’s mind &amp; an artist’s heart! is my best short description.</p>
          </div>
          <div className="ashwin-hero__bio">
            <p><strong>An engineer by mistake. Designer by profession. Artist by passion.</strong></p>
            <p>A designer, storyteller &amp; an urban sketcher with 23+ years of multidisciplinary creative experience.</p>
            <p>You will find me proactively dabbling between leading a team, sketching anywhere, talking about the next project and translating ideas into tangible form.</p>
            <p>Co-founded Studio Vitamin-D, a design studio of 30+ designers with Parag Natekar in 2014, crafting designs that impact and deliver delight for Indian and global customers.</p>
            <p>Proactively involved in design education, conducting workshops and modules with reputed design institutes in Pune and Mumbai.</p>
          </div>
        </div>
        <img className="ashwin-hero__accent" src={heroAccent} alt="" aria-hidden="true" />
      </section>

      <section className="ashwin-art" aria-labelledby="ashwin-art-title">
        <h2 id="ashwin-art-title">Outside of work, art is the space where I find my meditation.</h2>
        <ArtSlider items={sketches} label="Ashwin's sketches" />
      </section>
    </div>
  )
}
