import { caseStudies } from '../../home/data/caseStudies.js'
import { destinationFor } from '../../../data/routes.js'

const studiesById = new Map(caseStudies.map(study => [study.id, study]))

function WorkCard({ href, cover, title, tags = [] }) {
  return (
    <article className="detail-work__card" data-detail-reveal>
      <a href={destinationFor(href)}>
        <img src={cover} alt="" width="1024" height="770" loading="lazy" decoding="async" />
        <h3>{title}</h3>
        <ul className="detail-work__tags" aria-label="Project categories">
          {[...new Set(tags)].map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </a>
    </article>
  )
}

export function RelevantWork({ work }) {
  const projects = work.flatMap(({ studyId, ...project }) => {
    const study = studiesById.get(studyId)
    const defaults = study ? {
      href: study.href,
      cover: study.desktop.image.src,
      title: study.desktop.title,
      tags: study.desktop.tags,
    } : {}
    const card = { ...defaults, ...project }
    return card.href && card.cover && card.title ? [card] : []
  })

  if (!projects.length) return null

  return (
    <section className="detail-work" aria-labelledby="detail-work-title">
      <h2 id="detail-work-title">relevant work</h2>
      <div className="detail-work__grid">
        {projects.map(project => <WorkCard key={project.href} {...project} />)}
      </div>
    </section>
  )
}
