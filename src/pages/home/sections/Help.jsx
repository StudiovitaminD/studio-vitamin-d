import { LetsTalkCTA } from '../../../components/LetsTalkCTA.jsx'
import { HomeText } from '../components/HomeText.jsx'
import { BackgroundImage } from '../components/BackgroundImage.jsx'
// Migrated from the studio-owned published Framer homepage.
// Original responsive layout class names are retained for visual parity.

const messages = {
  "Launch": [
    "",
    " Your Idea Fast"
  ],
  "Gamification": [
    "Engage Audiences with ",
    ""
  ],
  "Boost": [
    "",
    " Your Team’s Design Power"
  ],
  "Brand Voice": [
    "Shape a Bold ",
    ""
  ],
  "Simplify": [
    "",
    " User Experiences"
  ],
  "Refresh": [
    "",
    " Your Brand Look"
  ]
}

const revealStyle = { willChange: 'transform', opacity: '1', transform: 'none' }

function HelpCard({ className, textClass, from, word, size, leading }) {
  const [before, after] = messages[word]
  return (
    <div className={className} data-border="true" style={revealStyle} data-vd-reveal="true" data-vd-reveal-from={from}>
      <div className={textClass} data-framer-component-type="RichTextContainer" style={{ transform: 'none' }}>
        <HomeText family={'"Poppins", "Home Poppins Placeholder", sans-serif'} size={size} tracking="0px" leading={leading} color="rgb(255, 255, 255)">
          {before}<span style={{ '--framer-text-color': 'rgb(255, 147, 38)' }} className="framer-text">{word}</span>{after}
        </HomeText>
      </div>
    </div>
  )
}

export function TabletHelp() {
  return (
    <div className="framer-1wbv3mc hidden-72rtr7 hidden-pwet2z hidden-qtafkp" id="howcanwehelp">
      <div className="framer-jd11dl" data-framer-component-type="RichTextContainer" style={{"transform": "none"}}>
        <p style={{"--framer-font-family": "\"Poppins\", \"Home Poppins Placeholder\", sans-serif", "--framer-font-size": "48px", "--framer-font-weight": "500", "--framer-line-height": "81.69px", "--framer-text-color": "rgb(149, 149, 149)"}} className="framer-text">{"how can we help you ?"}</p>
      </div>
      <div className="framer-17rfkau">
        <HelpCard className="framer-iimodo" textClass="framer-1rgwxxk" from="translateX(200px)" word="Launch" size="18px" leading="27px" />
        <HelpCard className="framer-14ac9sn" textClass="framer-1b3p7yw" from="translateY(100px)" word="Gamification" size="18px" leading="27px" />
        <HelpCard className="framer-1shl171" textClass="framer-1vudh0z" from="translateX(100px) translateY(100px)" word="Boost" size="18px" leading="27px" />
        <HelpCard className="framer-84gf0c" textClass="framer-t5ari8" from="translateX(100px) translateY(100px)" word="Brand Voice" size="18px" leading="27px" />
        <HelpCard className="framer-1t8op2s" textClass="framer-sg4bk3" from="translateX(-200px)" word="Simplify" size="18px" leading="27px" />
        <HelpCard className="framer-d0s2xr" textClass="framer-zytr7t" from="translateX(-100px) translateY(100px)" word="Refresh" size="18px" leading="27px" />
        <div className="ssr-variant hidden-pwet2z hidden-qtafkp hidden-72rtr7">
          <div className="framer-22fgfo-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="translateY(100px)">
            <LetsTalkCTA variant="help" size="tablet" />
          </div>
        </div>
      </div>
      <div className="ssr-variant hidden-pwet2z hidden-qtafkp hidden-72rtr7">
        <div className="framer-onup82">
          <BackgroundImage decoding="async" loading="lazy" width={"584"} height={"641"} sizes={"(min-width: 1920px) 584px, (min-width: 1280px) and (max-width: 1919.98px) 584px, (min-width: 810px) and (max-width: 1279.98px) 584px, (max-width: 809.98px) 1px"} srcSet={"/assets/WnP2p1XtHa1EMRdWNq1R0DGqAGA-3b279219.svg 584w"} src={"/assets/WnP2p1XtHa1EMRdWNq1R0DGqAGA-3b279219.svg"} alt="" fit="contain"  />
        </div>
      </div>
    </div>
  );
}

export function DesktopHelp() {
  return (
    <div className="framer-xek70u hidden-pwet2z hidden-1mienm0" id="howcanwehelp-1">
      <div className="framer-aw0bed" data-framer-component-type="RichTextContainer" style={{"transform": "none"}}>
        <p style={{"--framer-font-family": "\"Poppins\", \"Home Poppins Placeholder\", sans-serif", "--framer-font-size": "64px", "--framer-font-weight": "500", "--framer-line-height": "81.69px", "--framer-text-color": "rgb(149, 149, 149)"}} className="framer-text">{"how can we help you ?"}</p>
      </div>
      <div className="framer-2ye8zq">
        <HelpCard className="framer-xqv95v" textClass="framer-1afu1jx" from="translateX(200px)" word="Launch" size="24px" leading="36px" />
        <HelpCard className="framer-1n7ek8y" textClass="framer-kc8wts" from="translateY(100px)" word="Gamification" size="24px" leading="36px" />
        <HelpCard className="framer-bw1gv3" textClass="framer-1twv1u6" from="translateX(100px) translateY(100px)" word="Boost" size="24px" leading="36px" />
        <HelpCard className="framer-13febio" textClass="framer-dv9h5n" from="translateX(100px) translateY(100px)" word="Brand Voice" size="24px" leading="36px" />
        <HelpCard className="framer-14qnn23" textClass="framer-3ykear" from="translateX(-200px)" word="Simplify" size="24px" leading="36px" />
        <HelpCard className="framer-1llpjc8" textClass="framer-132djl5" from="translateX(-100px) translateY(100px)" word="Refresh" size="24px" leading="36px" />
        <div className="ssr-variant">
          <div className="framer-18b3gvi-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="translateY(100px)">
            <LetsTalkCTA variant="help" />
          </div>
        </div>
      </div>
      <div className="framer-1ucf9fy">
        <BackgroundImage decoding="async" loading="lazy" width={"584"} height={"641"} sizes={"(min-width: 1920px) 584px, (min-width: 1280px) and (max-width: 1919.98px) 584px, (min-width: 810px) and (max-width: 1279.98px) 584px, (max-width: 809.98px) 1px"} srcSet={"/assets/WnP2p1XtHa1EMRdWNq1R0DGqAGA-3b279219.svg 584w"} src={"/assets/WnP2p1XtHa1EMRdWNq1R0DGqAGA-3b279219.svg"} alt="pattern" fit="contain"  />
      </div>
    </div>
  );
}

export function MobileHelp() {
  return (
    <div className="framer-1a0wcge hidden-72rtr7 hidden-1mienm0 hidden-qtafkp" id="m-howcanwehelp" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="translateY(250px)">
      <div className="framer-ch4vcf">
        <div className="framer-1cmiowm" data-framer-component-type="RichTextContainer" style={{"transform": "none"}}>
          <p style={{"--framer-font-family": "\"Poppins\", \"Home Poppins Placeholder\", sans-serif", "--framer-font-size": "48px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "56px", "--framer-text-color": "rgb(149, 149, 149)"}} className="framer-text">{"how can we help you ?"}</p>
        </div>
      </div>
      <div className="framer-x4fux6">
        <HelpCard className="framer-1sx2zd4" textClass="framer-yyothi" from="translateX(-100px) translateY(100px)" word="Launch" size="18px" leading="28px" />
        <HelpCard className="framer-6cqnhq" textClass="framer-1ve3sr2" from="translateX(100px) translateY(100px)" word="Refresh" size="18px" leading="28px" />
        <HelpCard className="framer-z1kf7u" textClass="framer-o04h4h" from="translateX(-100px)" word="Gamification" size="18px" leading="28px" />
        <HelpCard className="framer-1p2vpp9" textClass="framer-1vgqz0t" from="translateX(100px) translateY(-100px)" word="Boost" size="18px" leading="28px" />
        <HelpCard className="framer-1v9bm4g" textClass="framer-jewts1" from="translateX(100px)" word="Brand Voice" size="18px" leading="28px" />
        <HelpCard className="framer-1umgbbd" textClass="framer-p0vjn2" from="translateX(-100px) translateY(-100px)" word="Simplify" size="18px" leading="28px" />
        <div className="ssr-variant hidden-1mienm0 hidden-qtafkp hidden-72rtr7">
          <div className="framer-1mllqt6-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="translateX(100px)">
            <LetsTalkCTA variant="help" size="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
