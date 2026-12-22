import { HomeText } from '../components/HomeText.jsx'
import { caseStudies } from '../data/caseStudies.js'
import { CompactCaseStudyCard, DesktopCaseStudyCard } from '../components/CaseStudyCard.jsx'

// Migrated from the studio-owned published Framer homepage.
// Original responsive layout class names are retained for visual parity.

export function CompactWork() {
  return (
    <div className="framer-qmknrx hidden-72rtr7 hidden-qtafkp">
      <div className="framer-1t92hfr" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="translateY(500px)">
        <div className="ssr-variant hidden-pwet2z hidden-qtafkp hidden-72rtr7">
          <a className="framer-1u10me4 hidden-pwet2z framer-lux5qc" href="/case-study" style={{"transform": "translateX(-50%)"}}>
            <div className="framer-1t97e8">
              <div className="framer-gziwfa">
                <div className="framer-1ukbn66" data-framer-component-type="RichTextContainer" style={{"transform": "none"}}>
                  <p style={{"--framer-font-family": "\"Poppins\", \"Home Poppins Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "600", "--framer-letter-spacing": "0.5px", "--framer-line-height": "24px", "--framer-text-color": "rgb(255, 255, 255)"}} className="framer-text">{"view all case studies"}</p>
                </div>
              </div>
              <div className="framer-u9ssg4" />
            </div>
          </a>
        </div>
        <div className="ssr-variant hidden-pwet2z hidden-qtafkp hidden-72rtr7">
          <div className="framer-1fqeh8f-container hidden-72rtr7">
            <div className="framer-2nbPn framer-1biwyf2 framer-v-109hixe" style={{"height": "100%", "width": "100%"}}>
              <div className="framer-12rarkt">
                {caseStudies.map(study => <CompactCaseStudyCard key={study.id} study={study} tablet />)}
              </div>
              <div className="framer-1j8cown">
                <div className="framer-e1vymp-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-17xeus3" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
                <div className="framer-199zd6l-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
                <div className="framer-1c8nocn-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
                <div className="framer-10b1fhx-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
              </div>
              <a className="framer-px554k framer-10k18y0" href="/case-study" style={{"backgroundColor": "rgb(52, 52, 52)", "transform": "translateX(-50%)"}}>
                <div className="framer-16uwhmk">
                  <div className="framer-5bih6r">
                    <div className="framer-6joxvk" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                      <HomeText size="18px" weight="600" tracking="0.5px" leading="24px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{"view all case studies"}</HomeText>
                    </div>
                  </div>
                  <div className="framer-1so31yo" style={{"backgroundColor": "rgb(255, 147, 38)", "borderBottomLeftRadius": "100px", "borderBottomRightRadius": "100px", "borderTopLeftRadius": "100px", "borderTopRightRadius": "100px"}} />
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="ssr-variant hidden-1mienm0 hidden-qtafkp hidden-72rtr7">
          <div className="framer-1fqeh8f-container hidden-72rtr7">
            <div className="framer-2nbPn framer-1biwyf2 framer-v-1biwyf2" style={{"height": "100%", "width": "100%"}}>
              <div className="framer-12rarkt">
                {caseStudies.map(study => <CompactCaseStudyCard key={study.id} study={study} />)}
              </div>
              <div className="framer-1j8cown">
                <div className="framer-e1vymp-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-17xeus3" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
                <div className="framer-199zd6l-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
                <div className="framer-1c8nocn-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
                <div className="framer-10b1fhx-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-18f9xl1" data-highlight={"true"} style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%", "opacity": "0.3"}} />
                </div>
              </div>
              <a className="framer-px554k framer-10k18y0" href="/case-study" style={{"backgroundColor": "rgb(52, 52, 52)", "transform": "translateX(-50%)"}}>
                <div className="framer-16uwhmk">
                  <div className="framer-5bih6r">
                    <div className="framer-6joxvk" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                      <HomeText size="18px" weight="600" tracking="0.5px" leading="24px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{"view all case studies"}</HomeText>
                    </div>
                  </div>
                  <div className="framer-1so31yo" style={{"backgroundColor": "rgb(255, 147, 38)", "borderBottomLeftRadius": "100px", "borderBottomRightRadius": "100px", "borderTopLeftRadius": "100px", "borderTopRightRadius": "100px"}} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1oq9xx" id="iz1" />
      <div className="framer-1hj6cdp" id="iy1" />
      <div className="framer-1si3vt7 hidden-72rtr7 hidden-1mienm0" id="ix1" />
    </div>
  );
}

export function DesktopWork() {
  return (
    <div className="framer-l59umx hidden-pwet2z hidden-1mienm0">
      <div className="ssr-variant">
        <div className="framer-3n5d63-container">
          <div className="framer-0YTyi framer-19ha4sk framer-v-19ha4sk" style={{"backgroundColor": "rgb(255, 255, 255)", "height": "100%", "width": "100%"}}>
            <div className="framer-d5c7qi">
              <div className="framer-vw5dzo">
                <div className="framer-8oi6b3-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-1s45vpa" data-highlight={"true"} style={{"backgroundColor": "rgb(52, 52, 52)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
                <div className="framer-qh9z1d-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-yy6bax" data-highlight={"true"} style={{"backgroundColor": "rgb(217, 217, 217)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
                <div className="framer-f5wpnh-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-yy6bax" data-highlight={"true"} style={{"backgroundColor": "rgb(217, 217, 217)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
                <div className="framer-1cx2ux5-container">
                  <div className="framer-QhyoK framer-1s45vpa framer-v-yy6bax" data-highlight={"true"} style={{"backgroundColor": "rgb(217, 217, 217)", "height": "100%", "width": "100%", "opacity": "1"}} />
                </div>
              </div>
              <div className="framer-x5o6a3">
                {caseStudies.map(study => <DesktopCaseStudyCard key={study.id} study={study} />)}
              </div>
            </div>
            <div className="framer-1litkgk">
              <div className="framer-1xu0y0w-container">
                <a className="framer-Oh0fa framer-1s5o7j7 framer-v-1s5o7j7 framer-12jn33z" href="/case-study">
                  <div className="framer-14992sc">
                    <div className="framer-1njtc13" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(52, 52, 52)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                      <HomeText size="18px" weight="600" tracking="0.5px" leading="24px" color="var(--extracted-r6o4lv, rgb(52, 52, 52))">{"view all case studies"}</HomeText>
                    </div>
                  </div>
                  <div className="framer-189ljcr" style={{"backgroundColor": "rgb(255, 147, 38)", "borderBottomLeftRadius": "100px", "borderBottomRightRadius": "100px", "borderTopLeftRadius": "100px", "borderTopRightRadius": "100px"}} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-t38c8j" id="b" />
      <div className="framer-1w1c80u" id="c" />
      <div className="framer-1fvsgz1" id="d" />
    </div>
  );
}
