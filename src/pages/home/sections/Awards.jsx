import { LogoTicker } from '../components/LogoTicker.jsx'
import { awards } from '../data/awards.js'

export function Awards() {
  return (
    <section className="framer-oo5h3r">
      <div className="framer-16q5dll awards-heading">
        <div className="framer-186qrzn" data-framer-component-type="RichTextContainer">
          <p className="framer-text awards-heading__text">Awards</p>
        </div>
      </div>
      <div className="framer-12qcgf1-container">
        <LogoTicker logos={awards} awards />
      </div>
    </section>
  )
}
