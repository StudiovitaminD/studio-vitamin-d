import heroShape from '../assets/hero-shape.svg'
const process = [
  ['understand', 'from research'],
  ['create', 'for users'],
  ['realise', 'for the real-world'],
]

export function ServicesHero() {
  return (
    <section className="services-hero" aria-labelledby="services-heading">
      <img className="services-hero__shape" src={heroShape} width="496" height="470" alt="" aria-hidden="true" />
      <div className="services-hero__content">
        <h1 id="services-heading" data-services-entrance>services</h1>
        <div className="services-hero__intro">
          <div className="services-hero__process">
            {process.map(([word, phrase]) => (
              <p key={word} data-services-entrance>
                <mark>{word}</mark>{' '}{phrase}
              </p>
            ))}
          </div>
          <p className="services-hero__description" data-services-entrance>
            We’re all about curiosity, creativity, and making things that truly matter. We love design as a spectrum and embrace a holistic approach to shape engaging digital products, memorable narratives, and immersive worlds crafted to spark delight and lasting impact.
          </p>
        </div>
      </div>
    </section>
  )
}
