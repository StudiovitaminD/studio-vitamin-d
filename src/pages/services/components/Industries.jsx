import { industries, industryPosition } from '../data/industries.js'

export function Industries() {
  return (
    <section className="service-industries" id="service-domain" aria-labelledby="industries-heading">
      <div className="service-industries__inner">
        <h2 id="industries-heading">
          While we value domain expertise, we remain domain agnostic tackling every challenge with a fresh, {' '}<span className="service-industries__closing">problem-solution mindset.</span>
        </h2>
        <ul className="service-industries__grid">
          {industries.map(tile => (
            <li
              key={tile.name}
              className="service-industries__tile"
              style={industryPosition(tile)}
              data-from-x={tile.from[0]}
              data-from-y={tile.from[1]}
            >{tile.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
