function TitleLines({ lines, className }) {
  return (
    <span className={className} aria-hidden="true">
      {lines.map((line, index) => (
        <span className="detail-title__line" key={line}>{index > 0 && ' '}{line}</span>
      ))}
    </span>
  )
}

export function ServiceDetailHero({ service, intro }) {
  return (
    <section className="detail-hero" aria-labelledby="detail-title">
      <a className="detail-hero__label" href="/services" data-detail-entrance>
        services
      </a>
      <div className="detail-hero__identity" data-detail-entrance>
        <h1 id="detail-title" aria-label={service.title}>
          <TitleLines
            lines={service.titleLines}
            className={service.compactTitleLines ? 'detail-title__desktop' : undefined}
          />
          {service.compactTitleLines && (
            <TitleLines lines={service.compactTitleLines} className="detail-title__compact" />
          )}
        </h1>
        <picture data-detail-icon>
          <source media="(max-width: 809.98px)" srcSet={service.mobileIcon} />
          <img src={service.icon} alt="" width="240" height="241" />
        </picture>
      </div>
      <div className="detail-hero__copy">
        {[service.description, ...intro].map(paragraph => (
          <p key={paragraph} data-detail-entrance>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
