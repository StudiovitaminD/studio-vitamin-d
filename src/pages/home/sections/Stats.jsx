import { HomeText } from '../components/HomeText.jsx'
import { PhotoCarousel } from '../components/PhotoCarousel.jsx'
import { studioGalleries } from '../data/studio.js'

// Migrated from the studio-owned published Framer homepage.
// Original responsive layout class names are retained for visual parity.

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
                <div className="framer-3inco0">
                  <div className="framer-1iyxeqh" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
                  </div>
                  <div className="framer-d1xi7y" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Years"}</HomeText>
                  </div>
                </div>
                <div className="framer-8uz1fz">
                  <div className="framer-dj4gja" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"35+"}</HomeText>
                  </div>
                  <div className="framer-e346pb" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Designers"}</HomeText>
                  </div>
                </div>
                <div className="framer-hcllg5">
                  <div className="framer-xyxfja" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"200+"}</HomeText>
                  </div>
                  <div className="framer-1c7lmbm" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Projects"}</HomeText>
                  </div>
                </div>
                <div className="framer-1wbdwh1">
                  <div className="framer-1q72un" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
                  </div>
                  <div className="framer-ak63or" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Domain"}</HomeText>
                  </div>
                </div>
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
                <div className="framer-3inco0">
                  <div className="framer-1iyxeqh" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
                  </div>
                  <div className="framer-d1xi7y" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Years"}</HomeText>
                  </div>
                </div>
                <div className="framer-8uz1fz">
                  <div className="framer-dj4gja" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"35+"}</HomeText>
                  </div>
                  <div className="framer-e346pb" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Designers"}</HomeText>
                  </div>
                </div>
                <div className="framer-hcllg5">
                  <div className="framer-xyxfja" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"200+"}</HomeText>
                  </div>
                  <div className="framer-1c7lmbm" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Projects"}</HomeText>
                  </div>
                </div>
                <div className="framer-1wbdwh1">
                  <div className="framer-1q72un" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="48px" weight="700" tracking="-0.5px" leading="60px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
                  </div>
                  <div className="framer-ak63or" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                    <HomeText size="18px" tracking="0px" leading="28px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Domain"}</HomeText>
                  </div>
                </div>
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
            <div className="framer-fs2u7d">
              <div className="framer-1iy9h79" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="24px" weight="700" tracking="0px" leading="30px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
              </div>
              <div className="framer-8vjn6w" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="14px" weight="500" tracking="0px" leading="20px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Years"}</HomeText>
              </div>
            </div>
            <div className="framer-fa6o23">
              <div className="framer-1ufzz6c" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="24px" weight="700" tracking="0px" leading="30px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"35+"}</HomeText>
              </div>
              <div className="framer-myvyhf" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="14px" weight="500" tracking="0px" leading="20px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Designers"}</HomeText>
              </div>
            </div>
            <div className="framer-dc3ix5">
              <div className="framer-1ntcj3w" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="24px" weight="700" tracking="0px" leading="30px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"200+"}</HomeText>
              </div>
              <div className="framer-19hiny0" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="14px" weight="500" tracking="0px" leading="20px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Projects"}</HomeText>
              </div>
            </div>
            <div className="framer-l3zpgs">
              <div className="framer-uj8eyq" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="24px" weight="700" tracking="0px" leading="30px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"10+"}</HomeText>
              </div>
              <div className="framer-g87qz2" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv": "rgb(39, 39, 39)", "--framer-paragraph-spacing": "0px", "transform": "none"}}>
                <HomeText size="14px" weight="500" tracking="0px" leading="20px" color="var(--extracted-r6o4lv, rgb(39, 39, 39))">{"Domain"}</HomeText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
