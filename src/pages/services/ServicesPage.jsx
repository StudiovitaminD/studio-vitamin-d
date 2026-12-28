import { useEffect, useRef } from 'react'
import { serviceCatalog } from '../../data/services.js'
import { ServicesHero } from './components/ServicesHero.jsx'
import { ServiceCard } from './components/ServiceCard.jsx'
import { EngagementModels } from './components/EngagementModels.jsx'
import { Industries } from './components/Industries.jsx'
import { useServicesAnimations } from './animations/useServicesAnimations.js'
import './services.css'

export function ServicesPage() {
  const page = useRef(null)
  useServicesAnimations(page)


  useEffect(() => {
    // The route is lazy-loaded; ensure a direct fragment URL still lands
    // at the requested section once its content exists.
    const frame = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1)
      if (!hash) return
      const target = document.getElementById(hash)
      target?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="services-page" ref={page}>
      <ServicesHero />
      <section className="services-list" aria-label="Our services">
        {serviceCatalog.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}
      </section>
      <EngagementModels />
      <Industries />
    </div>
  )
}
