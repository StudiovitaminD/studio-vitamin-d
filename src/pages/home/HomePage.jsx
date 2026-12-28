import { useRef } from 'react'
import { HeroInfoDialog, useHeroInfo } from './components/HeroInfo.jsx'
import { DesktopHero, MobileHero, TabletHero } from './sections/Hero.jsx'
import { CompactServices, DesktopServices } from './sections/Services.jsx'
import { CompactWork, DesktopWork } from './sections/Work.jsx'
import { DesktopAbout, CompactAbout } from './sections/About.jsx'
import { Awards } from './sections/Awards.jsx'
import { MobileClients, TabletClients, DesktopClients } from './sections/Clients.jsx'
import { TabletHelp, DesktopHelp, MobileHelp } from './sections/Help.jsx'
import { DesktopBlog, CompactBlog } from './sections/Blog.jsx'
import { DesktopStats, TabletStats, MobileStats } from './sections/Stats.jsx'
import { IconDefinitions } from './sections/IconDefinitions.jsx'
import { useHomeInteractions } from './useHomeInteractions.js'
import './home-fonts.css'
import './home-layout.css'
import './components/home-components.css'
import './home.css'

/**
 * Page-specific content only. SiteLayout already renders the shared Header,
 * PageContainer (<main>) and Footer. Never duplicate those elements here.
 */
export function HomePage() {
  const homeRef = useRef(null)
  useHomeInteractions(homeRef)
  const { dialogRef, openInfo } = useHeroInfo()

  return (
    <div className="home-page" ref={homeRef}>
      <div className="framer-awXuX framer-72rtr7 home-page__canvas">
        <CompactServices />
        <DesktopHero onOpenInfo={openInfo} />
        <DesktopServices />
        <CompactWork />
        <MobileClients />
        <DesktopAbout />
        <Awards />
        <TabletClients />
        <DesktopWork />
        <TabletHelp />
        <DesktopClients />
        <DesktopHelp />
        <DesktopBlog />
        <DesktopStats />
        <MobileHero onOpenInfo={openInfo} />
        <CompactAbout />
        <MobileHelp />
        <CompactBlog />
        <TabletHero onOpenInfo={openInfo} />
        <TabletStats />
        <MobileStats />
      </div>
      <IconDefinitions />
      <HeroInfoDialog dialogRef={dialogRef} />
      <dialog className="home-video-dialog" aria-label="Studio Vitamin-D showreel">
        <button type="button" className="home-video-dialog__close" aria-label="Close video">×</button>
        <video controls playsInline preload="metadata" />
      </dialog>
    </div>
  )
}
