import pattern from '../assets/pattern.svg'

function ServiceItem({ item }) {
  const { title, description, features } = item

  return (
    <article className={features?.length ? 'detail-item detail-item--expanded' : 'detail-item'}>
      <h3>{title}</h3>
      <p>{description}</p>
      {features?.length > 0 && (
        <ul>
          {features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
      )}
    </article>
  )
}

export function ServiceDetailContent({ service, groups, activeId }) {
  return (
    <div className="detail-content">
      <aside className="detail-sidebar">
        <p className="detail-sidebar__title">
          {(service.sidebarTitleLines ?? service.titleLines).map((line, index) => (
            <span key={line}>{index > 0 && ' '}{line}</span>
          ))}
        </p>
        <nav className="detail-nav" aria-label={`${service.title} sections`}>
          {groups.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeId === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <img
          className="detail-pattern"
          src={pattern}
          alt=""
          width="413"
          height="440"
          loading="lazy"
          decoding="async"
        />
      </aside>
      <div className="detail-groups">
        {groups.map(({ id, label, items, blocks = [items] }) => (
          <section id={id} className="detail-group" key={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`} className="detail-group__heading">{label}</h2>
            {blocks.map(block => (
              <div key={block[0].title} className="detail-group__grid">
                {block.map(item => <ServiceItem key={item.title} item={item} />)}
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
