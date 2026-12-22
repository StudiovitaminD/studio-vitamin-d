import { HomeText } from './HomeText.jsx'
import { BackgroundImage } from './BackgroundImage.jsx'

function DesktopServiceLink({ link, color }) {
  return (
    <div className={link.container}>
      <div className="framer-x99mI framer-b6mxs framer-1n4rgz7 framer-v-1n4rgz7">
        <div className="framer-1gyv807">
          <div className="framer-1a2d8q6" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "var(--variable-reference-rmyHm3AtF-oScvaDjl4)", "--framer-paragraph-spacing": "0px", "--variable-reference-rmyHm3AtF-oScvaDjl4": "rgb(255, 255, 255)", "transform": "none"}}>
            <HomeText size="20px" weight="500" tracking="0px" leading="30px" color="var(--extracted-r6o4lv, var(--variable-reference-rmyHm3AtF-oScvaDjl4))" dir="auto">
              <a className="framer-text framer-styles-preset-1gkf44u" data-styles-preset={"y2Yjz0XCZ"} href={link.href}>{link.label}</a>
            </HomeText>
          </div>
        </div>
        <div className="framer-29ac8f" style={{"backgroundColor": color}} />
      </div>
    </div>
  )
}

export function DesktopServiceCard({ service }) {
  return (
    <div className={service.cardClass} style={{"backgroundColor": "rgb(52, 52, 52)", "borderBottomRightRadius": "48px"}}>
      <div className={service.headingContainer}>
        <a className="framer-0hym8 framer-yyZBv framer-3vp1le framer-v-3vp1le framer-fk4ezx" href={service.href} style={{"backgroundColor": service.color, "height": "100%", "width": "100%"}}>
          <div className="framer-1olscxq" data-framer-component-type="RichTextContainer" style={{"--extracted-1w1cjl5": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", "transform": "none"}}>
            <h6 className="framer-text framer-styles-preset-1tm7tc9" data-styles-preset={"Hvuph15so"} dir="auto" style={{"--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-1w1cjl5, rgb(255, 255, 255))"}}>{service.summary}</h6>
          </div>
          <div className="framer-9fjgc4" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
            <HomeText size="80px" weight="500" tracking="-0.5px" leading="100px" color="var(--extracted-r6o4lv, rgb(255, 255, 255))">{"design for digital"}</HomeText>
          </div>
          <div className="framer-1ltk72b">
            <div data-framer-component-type="SVG" className="framer-1rfxsds" aria-hidden={"true"} style={{"imageRendering": "pixelated", "flexShrink": "0", "backgroundSize": "100% 100%", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 489 22%22><path d=%22M 33.579 -0.494 C 33.091 -0.982 32.3 -0.982 31.812 -0.494 C 31.323 -0.006 31.323 0.785 31.812 1.273 L 32.695 0.39 Z M 36.558 4.252 L 35.674 5.135 Z M 43.038 10.732 L 43.908 11.629 C 44.149 11.396 44.286 11.076 44.288 10.741 C 44.291 10.406 44.159 10.084 43.922 9.848 Z M 36.592 17.178 L 35.673 16.331 L 35.665 16.34 L 35.656 16.349 Z M 31.762 20.25 C 31.325 20.784 31.405 21.572 31.94 22.008 C 32.475 22.445 33.262 22.365 33.699 21.83 L 32.73 21.04 Z M 42.076 11.945 C 42.766 11.975 43.349 11.44 43.378 10.75 C 43.408 10.06 42.873 9.477 42.183 9.447 L 42.129 10.696 Z M 0.012 9.117 C -0.678 9.11 -1.243 9.664 -1.25 10.355 C -1.256 11.045 -0.702 11.61 -0.012 11.617 L 0 10.367 Z M 32.695 0.39 L 31.811 1.273 C 33.403 2.865 34.311 3.772 35.674 5.135 L 36.558 4.252 L 37.442 3.368 C 36.079 2.005 35.169 1.096 33.579 -0.494 Z M 36.558 4.252 L 35.674 5.135 C 38.249 7.711 39.869 9.331 40.845 10.307 C 41.333 10.795 41.661 11.123 41.866 11.328 C 41.969 11.43 42.041 11.502 42.087 11.549 C 42.111 11.572 42.127 11.589 42.138 11.6 C 42.144 11.605 42.148 11.61 42.151 11.612 C 42.152 11.614 42.153 11.615 42.154 11.615 C 42.154 11.616 42.154 11.616 42.154 11.616 C 42.154 11.616 42.155 11.616 42.155 11.616 C 42.155 11.616 42.155 11.616 42.155 11.616 C 42.155 11.616 42.155 11.616 43.038 10.732 C 43.922 9.848 43.922 9.848 43.922 9.848 C 43.922 9.848 43.922 9.848 43.922 9.848 C 43.921 9.848 43.921 9.847 43.921 9.847 C 43.921 9.847 43.921 9.847 43.921 9.847 C 43.92 9.846 43.919 9.845 43.918 9.844 C 43.915 9.841 43.911 9.837 43.905 9.832 C 43.894 9.821 43.878 9.804 43.854 9.781 C 43.808 9.734 43.736 9.662 43.633 9.56 C 43.428 9.354 43.101 9.027 42.613 8.539 C 41.636 7.563 40.016 5.943 37.442 3.368 Z M 43.038 10.732 C 42.168 9.835 42.168 9.835 42.168 9.835 C 42.168 9.835 42.168 9.835 42.168 9.835 C 42.167 9.835 42.167 9.835 42.167 9.836 C 42.166 9.836 42.165 9.837 42.164 9.838 C 42.162 9.84 42.158 9.844 42.154 9.848 C 42.145 9.857 42.131 9.87 42.113 9.888 C 42.078 9.922 42.025 9.973 41.958 10.038 C 41.824 10.169 41.63 10.357 41.393 10.589 C 40.918 11.053 40.268 11.69 39.564 12.384 C 38.167 13.764 36.533 15.397 35.673 16.331 L 36.592 17.178 L 37.512 18.025 C 38.324 17.142 39.914 15.552 41.321 14.163 C 42.02 13.473 42.667 12.839 43.139 12.378 C 43.376 12.147 43.568 11.96 43.701 11.83 C 43.768 11.766 43.82 11.715 43.855 11.681 C 43.873 11.664 43.886 11.651 43.895 11.642 C 43.899 11.638 43.903 11.635 43.905 11.632 C 43.906 11.631 43.907 11.63 43.908 11.63 C 43.908 11.63 43.908 11.629 43.908 11.629 C 43.908 11.629 43.908 11.629 43.908 11.629 C 43.908 11.629 43.908 11.629 43.038 10.732 Z M 36.592 17.178 L 35.656 16.349 C 34.922 17.179 34.388 17.636 33.807 18.148 C 33.204 18.68 32.578 19.25 31.762 20.25 L 32.73 21.04 L 33.698 21.83 C 34.392 20.98 34.906 20.513 35.461 20.023 C 36.038 19.514 36.68 18.965 37.528 18.006 Z M 42.129 10.696 L 42.183 9.447 C 37.313 9.238 5.038 9.164 0.012 9.117 L 0 10.367 L -0.012 11.617 C 5.099 11.665 37.26 11.738 42.076 11.945 Z%22 fill=%22rgb(255,255,255)%22><\/path><\/svg>')"}} />
          </div>
        </a>
      </div>
      <div className={service.detailContainer} data-original-name="homepage cards right">
        <div data-original-name="homepage cards right" className={'framer-hBozP framer-1026h6c ' + service.detailVariant} style={{"backdropFilter": "blur(3.25px)", "backgroundColor": "rgb(52, 52, 52)", "WebkitBackdropFilter": "blur(3.25px)", "height": "100%", "width": "100%", "borderBottomRightRadius": "48px"}}>
          <div className="framer-17qmlr0" style={{"transform": "none"}}>
            <BackgroundImage {...service.image} loading="lazy" />
          </div>
          <div className="framer-hc7ima">
            {service.links.map(link => <DesktopServiceLink key={link.container} link={link} color={service.color} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
