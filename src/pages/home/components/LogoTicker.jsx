import { BackgroundImage } from './BackgroundImage.jsx'

// Two copies are sufficient for the client track; a third covers wide awards
// viewports. Screen readers only encounter the first set.
export function LogoTicker({ logos, awards = false }) {
  const copies = awards ? 3 : 2
  if (awards) {
    return (
      <div role="region" aria-label="Logo ticker" className="award-ticker">
        <div className="award-ticker__track">
          {Array.from({ length: copies }, (_, copy) => (
            <ul key={copy} className="award-ticker__list" aria-hidden={copy > 0 || undefined}>
              {logos.map(({ src, label }) => (
                <li className="award-ticker__item" key={label}>
                  <img src={src} alt="" draggable={false} loading="lazy" decoding="async" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    )
  }
  return (
    <ul className="client-logo-ticker" data-vd-testimonials="true">
      {Array.from({ length: copies }, (_, copy) =>
        logos.map(({ cellClass, imageClass, ...image }, index) => (
          <li
            key={copy + '-' + index}
            className="ticker-item"
            aria-hidden={copy > 0 || undefined}
            aria-posinset={copy === 0 ? index + 1 : undefined}
            aria-setsize={copy === 0 ? logos.length : undefined}
          >
            <div className={cellClass}>
              <div className={imageClass}>
                <BackgroundImage {...image} loading="lazy" />
              </div>
            </div>
          </li>
        ))
      )}
    </ul>
  )
}
