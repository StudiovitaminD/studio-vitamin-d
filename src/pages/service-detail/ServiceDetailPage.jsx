import { useRef } from 'react'
import { serviceCatalog } from '../../data/services.js'
import { ServiceDetailHero } from './components/ServiceDetailHero.jsx'
import { ServiceDetailContent } from './components/ServiceDetailContent.jsx'
import { RelevantWork } from './components/RelevantWork.jsx'
import { useServiceDetail } from './hooks/useServiceDetail.js'
import './service-detail.css'

export function ServiceDetailPage({ detail }) {
  const page = useRef(null)
  const catalogEntry = serviceCatalog.find(({ id }) => id === detail.serviceId)
  const service = {
    ...catalogEntry,
    titleLines: detail.titleLines ?? catalogEntry.titleLines,
    compactTitleLines: detail.titleLines ? catalogEntry.titleLines : undefined,
    description: detail.description ?? catalogEntry.description,
    sidebarTitleLines: detail.sidebarTitleLines,
  }
  const activeId = useServiceDetail(page, detail)

  return (
    <div className="service-detail" data-layout={detail.layout} ref={page} style={{
      '--detail-accent': service.color,
      '--detail-mobile-title-size': detail.mobileTitleSize,
      '--detail-desktop-section-gap': detail.desktopSectionGap,
    }}>
      <ServiceDetailHero service={service} intro={detail.intro} />
      <ServiceDetailContent service={service} groups={detail.groups} activeId={activeId} />
      <RelevantWork work={detail.work} />
    </div>
  )
}
