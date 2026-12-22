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
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    document.title = 'UI/UX, Branding & Digital Product Design Services | Studio Vitamin D'
    if (description) {
      description.content = 'Explore Studio Vitamin D’s services in UI/UX design, branding, digital product design, web & app development, immersive experiences, AR/VR and gamified solutions for modern businesses.'
    }
    // The route is lazy-loaded; ensure a direct fragment URL still lands
    // at the requested section once its content exists.
    const frame = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1)
      if (!hash) return
      const target = document.getElementById(hash)
      target?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => {
      cancelAnimationFrame(frame)
      document.title = previousTitle
      if (description) description.content = previousDescription
    }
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
