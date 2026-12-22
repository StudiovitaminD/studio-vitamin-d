import heroAccent from '../../Assets/Mask group.svg'
import '../styles/ashwin.css'
import { ArtSlider } from '../components/ArtSlider.jsx'

const imageRoot = 'https://framerusercontent.com/images/'

const artistMoments = [
  ['EdFLTgv4FZHgAfgSkl24XHfQ9c.jpg', 'Working at my painting studio'],
  ['vvvimidpPhGAWwV6yD4O38ogJ4.jpg', 'Working at my painting studio'],
  ['HgRs3CCsrPGqeZ81CymYBlQiMk.jpg', 'Working at my painting studio'],
]

const educatorMoments = [
  ['mtlph3uATDPsUuzowzczh22K8Oo.jpg', 'Speaker at Pune Design Festival'],
  ['efG3F6YuojrLl5MWWmZe36kBK0.jpg', 'Conducting the International Open Elective at NID Ahmedabad'],
  ['R20W32MxIC1DmibeeXf6TwbAVxQ.jpg', 'Chief guest at BRICKS College of Architecture'],
  ['9D9gUs0AQg2mw0DJpbkvJbawLHk.jpg', 'Conducting a design workshop for a startup'],
  ['TbDt0hRV7cspD2Lnxdnn1sqpg.jpg', 'Visiting faculty at a design college for UX design and motion'],
  ['57C2Sby9PP5iwrvaaRLqOlUTTA.jpg', 'Speaker at an entrepreneur summit'],
  ['zAZ6O4BGWKmOPlnllTmByNmGSM.jpg', 'Teaching and learning through design'],
  ['rr7K7dcQDbg6AvxGbz9WIg3UyA.jpg', 'Design education in practice'],
]

function MediaRail({ title, items, className = '' }) {
  return (
    <section className={`ashwin-art ${className}`} aria-label={title}>
      <h2>{title}</h2>
      <ArtSlider items={items} label={title} />
    </section>
  )
}

export function ParagPage() {
  return (
    <div className="ashwin-page parag-page">
      <section className="ashwin-hero" aria-labelledby="parag-title">
        <div className="ashwin-hero__portrait">
          <img src={`${imageRoot}BVxG9UEg0K7OhqGjOqwZWnjz04.png?width=900`} alt="Parag Natekar" />
        </div>
        <div className="ashwin-hero__content">
          <div>
            <p className="ashwin-hero__eyebrow">Co-founder</p>
            <h1 id="parag-title">Parag Natekar</h1>
            <p className="ashwin-hero__quote">An artist and designer who thrives on curiosity and the joy of making.</p>
          </div>
          <div className="ashwin-hero__bio">
            <p>I’m an artist who loves to paint, and a designer who loves solving tricky problems. My approach is simple: keep it human, keep it holistic. Whether it’s UX, communication, storytelling, or materials, I like connecting the dots and crafting solutions that feel meaningful.</p>
            <p>Over the past 20+ years, I’ve worn many hats: Visualizer, Animator, Illustrator, UX Designer, Design Manager, Design Director, and Entrepreneur. I’ve had the chance to work with enterprises, startups, Fortune 500s, and social organizations.</p>
            <p>At Studio Vitamin D, I move between exploring new collaborations and building connections, and working closely with my team—mentoring, challenging, and keeping curiosity alive.</p>
            <p>Outside the studio, I retreat into my painting practice. It’s where I experiment, explore drawing and mark-making.</p>
            <p>I also teach UX, animation, and storytelling at design schools, which keeps me on my toes and constantly learning.</p>
            <p>I love conversations that go deep, about art, design, films, or philosophy. What I don’t love: jargon and pushy attitudes.</p>
          </div>
        </div>
        <img className="ashwin-hero__accent" src={heroAccent} alt="" aria-hidden="true" />
      </section>

      <MediaRail title="as an artist…" items={artistMoments} className="parag-art--artist" />
      <MediaRail title="as a design educator…" items={educatorMoments} className="parag-art--educator" />
    </div>
  )
}
