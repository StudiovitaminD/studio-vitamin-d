import { studioStats } from '../../../data/studioStats.js'
import { HomeText } from '../components/HomeText.jsx'
import { PhotoCarousel } from '../components/PhotoCarousel.jsx'
import { studioGalleries } from '../data/studio.js'

// Migrated from the studio-owned published Framer homepage.
// Original responsive layout class names are retained for visual parity.

const statTextStyle = { '--extracted-r6o4lv': 'rgb(39, 39, 39)', '--framer-paragraph-spacing': '0px', transform: 'none' }
const statColor = 'var(--extracted-r6o4lv, rgb(39, 39, 39))'

function StudioStat({ className, valueClass, labelClass, index, compact = false }) {
  const { value, label } = studioStats[index]
  return (
    <div className={className}>
      <div className={valueClass} data-framer-component-type="RichTextContainer" style={statTextStyle}>
        <HomeText size={compact ? '24px' : '48px'} weight="700" tracking={compact ? '0px' : '-0.5px'} leading={compact ? '30px' : '60px'} color={statColor}>{value}</HomeText>
      </div>
      <div className={labelClass} data-framer-component-type="RichTextContainer" style={statTextStyle}>
        <HomeText size={compact ? '14px' : '18px'} weight={compact ? '500' : undefined} tracking="0px" leading={compact ? '20px' : '28px'} color={statColor}>{label}</HomeText>
      </div>
    </div>
  )
}

export function DesktopStats() {
  return (
    <div className="ssr-variant">
      <div className="framer-s44phk-container hidden-pwet2z hidden-1mienm0">
        <div className="framer-FcWmq framer-keypb3 framer-v-keypb3" style={{"backgroundColor": "rgb(255, 255, 255)", "width": "100%"}}>
          <div className="framer-1oetj8f">
            <div className="framer-bhbfpl">
              <div className="framer-1xemrbe-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                <PhotoCarousel photos={studioGalleries.studioPortraits} />
              </div>
              <div className="framer-bh2f6y">
                <div className="framer-n36b3p">
                  <div className="framer-n7j7e3-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                    <PhotoCarousel photos={studioGalleries.studioEvents} gap={8} />
                  </div>
                  <div className="framer-1nlw02a-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                    <PhotoCarousel photos={studioGalleries.studioMoments} gap={8} />
                  </div>
                </div>
                <div className="framer-ma2hxc">
                  <div className="framer-sx6ehh-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                    <PhotoCarousel photos={studioGalleries.teamEvents} gap={8} />
                  </div>
                  <div className="framer-16aeo12-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                    <PhotoCarousel photos={studioGalleries.konkanAwards} gap={8} />
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1pdme3g">
              <div className="framer-1oq5lxy-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                <PhotoCarousel photos={studioGalleries.studioLife} gap={8} />
              </div>
              <div className="framer-1dnlpy6" style={{"backgroundColor": "rgb(243, 243, 243)", "willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                <StudioStat className="framer-3inco0" valueClass="framer-1iyxeqh" labelClass="framer-d1xi7y" index={0} />
                <StudioStat className="framer-8uz1fz" valueClass="framer-dj4gja" labelClass="framer-e346pb" index={1} />
                <StudioStat className="framer-hcllg5" valueClass="framer-xyxfja" labelClass="framer-1c7lmbm" index={2} />
                <StudioStat className="framer-1wbdwh1" valueClass="framer-1q72un" labelClass="framer-ak63or" index={3} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TabletStats() {
  return (
    <div className="ssr-variant hidden-pwet2z hidden-qtafkp hidden-72rtr7">
      <div className="framer-a4v04c-container hidden-72rtr7 hidden-pwet2z hidden-qtafkp">
        <div className="framer-FcWmq framer-keypb3 framer-v-1q284lx" style={{"backgroundColor": "rgb(255, 255, 255)", "width": "100%"}}>
          <div className="framer-1oetj8f">
            <div className="framer-bhbfpl">
              <div className="framer-d1xyqr">
                <div className="framer-1xjddui-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.teamEvents} />
                </div>
                <div className="framer-59vzma-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.konkanAwards} />
                </div>
              </div>
              <div className="framer-d0s4vi-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                <PhotoCarousel photos={studioGalleries.studioLife} gap={8} />
              </div>
            </div>
            <div className="framer-1pdme3g">
              <div className="framer-1dnlpy6" style={{"backgroundColor": "rgb(243, 243, 243)", "willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                <StudioStat className="framer-3inco0" valueClass="framer-1iyxeqh" labelClass="framer-d1xi7y" index={0} />
                <StudioStat className="framer-8uz1fz" valueClass="framer-dj4gja" labelClass="framer-e346pb" index={1} />
                <StudioStat className="framer-hcllg5" valueClass="framer-xyxfja" labelClass="framer-1c7lmbm" index={2} />
                <StudioStat className="framer-1wbdwh1" valueClass="framer-1q72un" labelClass="framer-ak63or" index={3} />
              </div>
            </div>
          </div>
          <div className="framer-1m56fa7">
            <div className="framer-1oz31ty-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
              <PhotoCarousel photos={studioGalleries.studioPortraits} />
            </div>
            <div className="framer-9orc2o">
              <div className="framer-tjr00n">
                <div className="framer-a3kqql-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.studioEvents} />
                </div>
                <div className="framer-14cp58f-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.studioMoments} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileStats() {
  return (
    <div className="ssr-variant hidden-1mienm0 hidden-qtafkp hidden-72rtr7">
      <div className="framer-e9ki8x-container hidden-72rtr7 hidden-1mienm0 hidden-qtafkp">
        <div className="framer-FcWmq framer-keypb3 framer-v-5ma7uw" style={{"backgroundColor": "rgb(255, 255, 255)", "width": "100%"}}>
          <div className="framer-1m56fa7">
            <div className="framer-1oz31ty-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
              <PhotoCarousel photos={studioGalleries.studioPortraits} />
            </div>
            <div className="framer-9orc2o">
              <div className="framer-tjr00n">
                <div className="framer-a3kqql-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.studioEvents} />
                </div>
                <div className="framer-14cp58f-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.studioMoments} />
                </div>
              </div>
            </div>
          </div>
          <div className="framer-1235a88">
            <div className="framer-1xjnw5a">
              <div className="framer-12wpj9r">
                <div className="framer-y64g8w-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.teamEvents} />
                </div>
                <div className="framer-5cliii-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
                  <PhotoCarousel photos={studioGalleries.konkanAwards} />
                </div>
              </div>
            </div>
            <div className="framer-ddksda-container" style={{"willChange": "transform", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
              <PhotoCarousel photos={studioGalleries.studioLife} gap={8} />
            </div>
          </div>
          <div className="framer-1gqwlb8" style={{"backgroundColor": "rgb(243, 243, 243)", "willChange": "transform", "borderBottomRightRadius": "47px", "opacity": "1", "transform": "none"}} data-vd-reveal="true" data-vd-reveal-from="scale(0.5)">
            <StudioStat className="framer-fs2u7d" valueClass="framer-1iy9h79" labelClass="framer-8vjn6w" index={0} compact />
            <StudioStat className="framer-fa6o23" valueClass="framer-1ufzz6c" labelClass="framer-myvyhf" index={1} compact />
            <StudioStat className="framer-dc3ix5" valueClass="framer-1ntcj3w" labelClass="framer-19hiny0" index={2} compact />
            <StudioStat className="framer-l3zpgs" valueClass="framer-uj8eyq" labelClass="framer-g87qz2" index={3} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
