import { TestimonialCarousel } from '../components/TestimonialCarousel.jsx'
import { LogoTicker } from '../components/LogoTicker.jsx'
import { BackgroundImage } from '../components/BackgroundImage.jsx'
import { clientLogos } from '../data/clients.js'

const layouts = {
  mobile: {
    outer: 'framer-6mu2jp hidden-72rtr7 hidden-1mienm0 hidden-qtafkp',
    container: 'framer-xscjc0-container',
    variant: 'framer-v-dz4bc7',
  },
  tablet: {
    outer: 'framer-1rrv99j hidden-72rtr7 hidden-pwet2z hidden-qtafkp',
    container: 'framer-wz4qib-container',
    variant: 'framer-v-1bc67p',
  },
  desktop: {
    outer: 'framer-1jlydvd hidden-pwet2z hidden-1mienm0',
    container: 'framer-w85p3s-container',
    variant: 'framer-v-1bt4jrn',
  },
}

function Clients({ layout }) {
  const config = layouts[layout]
  const mobile = layout === 'mobile'
  return (
    <section className={config.outer}>
      <div className={config.container}>
        <div className={'framer-5sdEY framer-1bt4jrn ' + config.variant} style={{ backgroundColor: '#fff', width: '100%' }}>
          <div className="framer-a8amhe">
            <div className="framer-xvehi6" style={{ transform: layout === 'desktop' ? 'rotate(-90deg)' : 'none' }}>
              <div className="framer-hy7ar2" data-framer-component-type="RichTextContainer">
                <p className="framer-text clients-heading" dir="auto">customers</p>
              </div>
              <div className="framer-1rpiq6b" style={{ transform: 'rotate(90deg)' }}>
                <div className="framer-11y0g0">
                  <BackgroundImage width={76} height={87} src="/assets/YwoydrhGfx6pxojQXPvW3cntgHc-49a31d04.svg" alt="happy clients icon" fit="contain" loading="lazy" />
                </div>
              </div>
            </div>
            <div className="framer-1fc6j8p">
              <div className="framer-a8ty8n">
                <div data-framer-component-type="SVG" className="framer-ykhywi" aria-hidden={"true"} style={{"imageRendering": "pixelated", "flexShrink": "0", "backgroundSize": "100% 100%", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 44 44%22><path d=%22M 0 43.04 L 0 30.939 C 0 25.204 1.357 20.673 4.072 17.347 C 6.825 14.02 10.82 11.841 16.058 10.809 L 16.058 16.773 C 12.158 17.997 9.539 20.099 8.201 23.082 C 7.513 24.649 7.226 26.274 7.341 27.956 L 16.345 27.956 L 16.345 43.04 Z M 43.242 16.773 C 39.381 17.958 36.781 20.099 35.443 23.196 C 34.678 24.84 34.372 26.427 34.525 27.956 L 43.529 27.956 L 43.529 43.04 L 27.184 43.04 L 27.184 30.939 C 27.184 25.127 28.58 20.577 31.371 17.289 C 34.2 14.001 38.157 11.841 43.242 10.809 Z%22 fill=%22rgb(52,52,52)%22 opacity=%220.2%22><\/path><\/svg>')"}} />
              </div>
              <div className="framer-vd9ssx-container">
                <TestimonialCarousel mobile={mobile} />
              </div>
            </div>
          </div>
          <div className="framer-56bkbu">
            <div className="framer-1ownkxb">
              <div className="framer-1b29l7e">
                <LogoTicker logos={clientLogos} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export const MobileClients = () => <Clients layout="mobile" />
export const TabletClients = () => <Clients layout="tablet" />
export const DesktopClients = () => <Clients layout="desktop" />
