import arrowIcon from '../assets/arrow.svg'
import { destinationFor } from '../../../data/routes.js'

export function ServiceCard({ service, index }) {
  const { id, title, titleLines, href, color, icon, mobileIcon, description, links } = service
  return (
    <article
      className={`service-card service-card--${index % 2 ? 'right' : 'left'}`}
      id={id}
      aria-labelledby={`${id}-title`}
      style={{ '--service-accent': color }}
    >
      <a className="service-card__identity" href={destinationFor(href)} aria-label={title}>
        <picture className="service-card__icon">
          <source media="(max-width: 809px)" srcSet={mobileIcon} />
          <img src={icon} width="240" height="241" alt="" loading="lazy" />
        </picture>
        <h2 id={`${id}-title`}>
          {titleLines.map((line, i) => <span key={line}>{i > 0 ? ' ' : ''}{line}</span>)}
        </h2>
        <img className="service-card__arrow" src={arrowIcon} alt="" width="27" height="14" />
      </a>
      <div className="service-card__details">
        <p>{description}</p>
        <ul className="service-card__links">
          {links.map(({ label, href }) => (
            <li key={label}><a href={destinationFor(href)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </article>
  )
}
