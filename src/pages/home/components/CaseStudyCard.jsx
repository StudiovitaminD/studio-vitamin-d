import { HomeText } from './HomeText.jsx'
import { BackgroundImage } from './BackgroundImage.jsx'

export function CompactCaseStudyCard({ study, tablet = false }) {
  return (
    <div className={study.compact.container} data-original-name={study.id}>
      <div data-original-name={study.id} className={'framer-iV7d4 framer-177abmk ' + (tablet ? 'framer-v-1pxp72m' : 'framer-v-177abmk')} style={{"height": "100%", "width": "100%"}}>
        <BackgroundImage {...study.compact.image} loading="lazy" />
        <a className="framer-pw1kfo framer-ndvhis" href={study.href}>
          <div className="framer-k66cgn">
            <div className="framer-1o2mlw8" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
              <HomeText weight="600" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{study.company}</HomeText>
            </div>
            <div className="framer-16m7o7f" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
              <HomeText size="32px" weight="600" tracking="-0.5px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{study.compact.title}</HomeText>
            </div>
          </div>
          <div className="framer-62l4z5">
            <div className="framer-hiro4z" style={{"backgroundColor": "rgb(255, 255, 255)", "borderBottomLeftRadius": "27.35px", "borderBottomRightRadius": "27.35px", "borderTopLeftRadius": "27.35px", "borderTopRightRadius": "27.35px"}}>
              <div className="framer-1yyq9ky" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(68, 68, 68)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="12px" tracking="0px" leading="16px" align="center" color="var(--extracted-r6o4lv, rgb(68, 68, 68))">{study.compact.tags[0]}</HomeText>
              </div>
            </div>
            <div className="framer-1caf7ih" style={{"backgroundColor": "rgb(255, 255, 255)", "borderBottomLeftRadius": "27.35px", "borderBottomRightRadius": "27.35px", "borderTopLeftRadius": "27.35px", "borderTopRightRadius": "27.35px"}}>
              <div className="framer-134nh3y" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(68, 68, 68)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="12px" tracking="0px" leading="16px" align="center" color="var(--extracted-r6o4lv, rgb(68, 68, 68))">{study.compact.tags[1]}</HomeText>
              </div>
            </div>
          </div>
          <div data-framer-component-type="SVG" className="framer-1b50fo3" aria-hidden={"true"} style={{"imageRendering": "pixelated", "flexShrink": "0", "fill": "rgba(0,0,0,1)", "color": "rgba(0,0,0,1)"}}>
            <div className="svgContainer" style={{"width": "100%", "height": "100%", "aspectRatio": "inherit"}}>
              <svg style={{"width": "100%", "height": "100%"}} viewBox="0 0 47 24">
                <use href="#svg-1927544489_3553" />
              </svg>
            </div>
          </div>
        </a>
      </div>
    </div>
  )
}

export function DesktopCaseStudyCard({ study }) {
  return (
    <div className={study.desktop.container} data-original-name={study.id}>
      <a data-original-name={study.id} className="framer-Eapqa framer-9n0lsq framer-v-9n0lsq framer-1a4czbh" href={study.href} style={{"height": "100%", "width": "100%", "borderTopLeftRadius": "48px"}}>
        <div className="framer-1kjkz2f">
          <div className="framer-1kd6hiw">
            <div className="framer-bz7z8b" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "var(--variable-reference-kDVdXEc9P-wTNT1gMMU)", "--framer-paragraph-spacing": "0px", "--variable-reference-kDVdXEc9P-wTNT1gMMU": "rgb(255, 255, 255)", "transform": "none"}}>
              <HomeText weight="600" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, var(--variable-reference-kDVdXEc9P-wTNT1gMMU))" dir="auto">{study.company}</HomeText>
            </div>
            <div className="framer-jezvod" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
              <HomeText size="48px" weight="600" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{study.desktop.title}</HomeText>
            </div>
          </div>
          <div className="framer-1b3jezq">
            <div className="framer-1dqg4t5" style={{"backgroundColor": "rgb(255, 255, 255)", "borderBottomLeftRadius": "27.35px", "borderBottomRightRadius": "27.35px", "borderTopLeftRadius": "27.35px", "borderTopRightRadius": "27.35px"}}>
              <div className="framer-ay4383" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(77, 77, 77)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="12px" weight="500" tracking="0px" leading="18px" align="center" color="var(--extracted-r6o4lv, rgb(77, 77, 77))">{study.desktop.tags[0]}</HomeText>
              </div>
            </div>
            <div className="framer-11s8tod" style={{"backgroundColor": "rgb(255, 255, 255)", "borderBottomLeftRadius": "27.35px", "borderBottomRightRadius": "27.35px", "borderTopLeftRadius": "27.35px", "borderTopRightRadius": "27.35px"}}>
              <div className="framer-fqo7y8" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(77, 77, 77)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="12px" weight="500" tracking="0px" leading="18px" align="center" color="var(--extracted-r6o4lv, rgb(77, 77, 77))">{study.desktop.tags[1]}</HomeText>
              </div>
            </div>
          </div>
          <div className="framer-4jzd27">
            <div data-framer-component-type="SVG" className="framer-16w5mwg" aria-hidden={"true"} style={{"imageRendering": "pixelated", "flexShrink": "0", "backgroundSize": "100% 100%", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 64 64%22><path d=%22M 43.579 21.116 C 43.091 20.628 42.3 20.628 41.812 21.116 C 41.323 21.604 41.323 22.396 41.812 22.884 L 42.695 22 Z M 46.558 25.862 L 45.674 26.746 Z M 53.038 32.342 L 53.908 33.24 C 54.149 33.006 54.286 32.686 54.288 32.352 C 54.291 32.017 54.159 31.695 53.922 31.458 Z M 46.592 38.788 L 45.673 37.941 L 45.665 37.95 L 45.656 37.96 Z M 41.762 41.86 C 41.325 42.395 41.405 43.182 41.94 43.619 C 42.475 44.055 43.262 43.976 43.699 43.441 L 42.73 42.65 Z M 52.076 33.555 C 52.766 33.585 53.349 33.05 53.378 32.36 C 53.408 31.67 52.873 31.087 52.183 31.058 L 52.129 32.307 Z M 10.012 30.727 C 9.322 30.72 8.757 31.275 8.75 31.965 C 8.744 32.655 9.298 33.22 9.988 33.227 L 10 31.977 Z M 42.695 22 L 41.811 22.884 C 43.403 24.475 44.311 25.383 45.674 26.746 L 46.558 25.862 L 47.442 24.978 C 46.079 23.615 45.169 22.706 43.579 21.116 Z M 46.558 25.862 L 45.674 26.746 C 48.249 29.321 49.869 30.941 50.845 31.918 C 51.333 32.406 51.661 32.733 51.866 32.938 C 51.969 33.041 52.041 33.113 52.087 33.159 C 52.111 33.183 52.127 33.199 52.138 33.21 C 52.144 33.216 52.148 33.22 52.151 33.223 C 52.152 33.224 52.153 33.225 52.154 33.226 C 52.154 33.226 52.154 33.226 52.154 33.226 C 52.154 33.226 52.155 33.227 52.155 33.227 C 52.155 33.227 52.155 33.227 52.155 33.227 C 52.155 33.227 52.155 33.227 53.038 32.342 C 53.922 31.458 53.922 31.458 53.922 31.458 C 53.922 31.458 53.922 31.458 53.922 31.458 C 53.921 31.458 53.921 31.458 53.921 31.458 C 53.921 31.458 53.921 31.457 53.921 31.457 C 53.92 31.456 53.919 31.455 53.918 31.454 C 53.915 31.451 53.911 31.447 53.905 31.442 C 53.894 31.431 53.878 31.414 53.854 31.391 C 53.808 31.345 53.736 31.273 53.633 31.17 C 53.428 30.965 53.101 30.638 52.613 30.15 C 51.636 29.173 50.016 27.553 47.442 24.978 Z M 53.038 32.342 C 52.168 31.445 52.168 31.445 52.168 31.445 C 52.168 31.445 52.168 31.445 52.168 31.445 C 52.167 31.446 52.167 31.446 52.167 31.446 C 52.166 31.447 52.165 31.448 52.164 31.449 C 52.162 31.451 52.158 31.454 52.154 31.459 C 52.145 31.468 52.131 31.481 52.113 31.498 C 52.078 31.533 52.025 31.584 51.958 31.649 C 51.824 31.78 51.63 31.968 51.393 32.2 C 50.918 32.663 50.268 33.3 49.564 33.995 C 48.167 35.375 46.533 37.007 45.673 37.941 L 46.592 38.788 L 47.512 39.635 C 48.324 38.753 49.914 37.163 51.321 35.774 C 52.02 35.084 52.667 34.45 53.139 33.989 C 53.376 33.758 53.568 33.571 53.701 33.441 C 53.768 33.376 53.82 33.326 53.855 33.291 C 53.873 33.274 53.886 33.261 53.895 33.253 C 53.899 33.248 53.903 33.245 53.905 33.243 C 53.906 33.242 53.907 33.241 53.908 33.24 C 53.908 33.24 53.908 33.24 53.908 33.24 C 53.908 33.24 53.908 33.24 53.908 33.24 C 53.908 33.24 53.908 33.24 53.038 32.342 Z M 46.592 38.788 L 45.656 37.96 C 44.922 38.789 44.388 39.246 43.807 39.758 C 43.204 40.29 42.578 40.86 41.762 41.86 L 42.73 42.65 L 43.698 43.441 C 44.392 42.591 44.906 42.123 45.461 41.633 C 46.038 41.124 46.68 40.575 47.528 39.616 Z M 52.129 32.307 L 52.183 31.058 C 47.313 30.849 15.038 30.775 10.012 30.727 L 10 31.977 L 9.988 33.227 C 15.099 33.275 47.26 33.349 52.076 33.556 Z%22 fill=%22rgb(255,255,255)%22><\/path><\/svg>')"}} />
          </div>
        </div>
        <div className="framer-2oceej">
          <BackgroundImage {...study.desktop.image} loading="lazy" />
        </div>
      </a>
    </div>
  )
}
