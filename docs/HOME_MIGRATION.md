# Homepage integration

## Changed files

- `src/App.jsx`: adds `HomePage` as the child of the existing `SiteLayout`.
- `src/pages/home/HomePage.jsx`: page-specific composition, no second Header, Footer, or main element.
- `src/pages/home/sections/`: homepage hero, services, work, about, awards, customers, help, blog, stats, and icon definitions.
- `src/pages/home/useHomeInteractions.js`: page-only scroll-stage switching, native reveal animations, carousel/marquee behavior and showreel modal; supports reduced-motion.
- `src/pages/home/home-fonts.css`, `home-layout.css`, `home.css`: scoped original layout rules and homepage-specific integration / responsive animation CSS.
- `public/assets/`: source site media and fonts.
- `src/styles/global.css`: appended CSS-only menu-state fix. No original styles were removed or modified.
- `README.md`: integration instructions.

## Existing foundation retained

Verified byte-for-byte against supplied ZIP: `BrandMark.jsx`, `Header.jsx`, `Footer.jsx`, `PageContainer.jsx`, and `SiteLayout.jsx`. The framework remains React and Vite. The latest animation update adds GSAP and @gsap/react to package.json and the lockfile.

## Verification of the earlier migration

- `npm ci` and `npm run build` succeeded.
- Chromium rendered desktop and mobile hero layouts.
- Tested at 320, 390, 810, 1024, 1280, 1440, 1920 pixels: one shared header/footer/main, no page-level horizontal overflow, no broken loaded images.
- Shared menu tested open/closed on desktop and mobile.
- Hero video dialog tested open and closed.
- Desktop services, work and about scroll stages advanced; mobile services and work advanced.
- Verified selected why-us statement visible after its stage change.
- Asset audit: zero missing local asset references and zero Framer CDN references in homepage components and CSS.
- No browser page errors or failed asset requests observed in responsive QA.

## Outstanding / intentional limitations

- The uploaded project uses Vite, and this update preserves that framework instead of replacing the user's shared foundation. Moving to Next.js App Router can be a separate task.
- Some original breakpoint-specific markup and layout selectors remain to preserve the established visuals and ScrollTrigger/Flip geometry. The repeated media and card content is now data-driven. The production build succeeds but Vite still reports a chunk above its advisory 500 kB threshold.
- Framer-specific runtime animations are reconstructed; fine-tuning easing, timing, and hover states against the editable original is still needed. Visual checks were of the local implementation, not a complete side-by-side browser comparison against live Framer.
- CMS cards are static as captured; chatbot/lead integrations and remaining routes are not included. Existing relative navigation destinations are preserved; this starter does not yet have a router or migrated route content.
- The shared PageContainer's 1600px max-width still applies on wide displays.
- Source archive omits node_modules, build artifacts, and the uploaded Mac-specific ZIP metadata / git internals.


## GSAP animation update

- ScrollTrigger drives services, selected work and desktop/compact Why-us stages in both scroll directions. Native sticky positioning is preserved instead of adding nested pin spacers.
- GSAP Flip animates the actual old/new card bounding boxes instead of CSS transitions between incompatible `left/right` and `top/bottom` positions. On desktop the case studies enter from the right over the preceding card (observed on the live Framer homepage); services enter from the left. Compact variants retain their original vertical positions.
- Mobile Why-us keeps all three statements in one sticky, stable-height slot, with GSAP-controlled transitions and active indicator. Mobile testimonials reserve the height of the longest quote; arrow controls have been removed.
- Hero entrances, scroll reveals, Why-us opacity, testimonial and gallery transitions, and continuously scrolling logos now use GSAP tweens rather than CSS keyframes or the Web Animations API. CSS retains normal layout, sticky positioning, hover and focus styles.
- ScrollTrigger stages use equal scroll intervals: `--home-stage-scroll` in `home.css` is 140svh on desktop/tablet and 150svh on phones. The scene height is one sticky viewport plus one interval per card. `CARD_SLIDE_DURATION` (1.2s) and `CARD_FADE_DURATION` (0.9s) in `animations/scrollScenes.js` control the transitions. Testimonial autoplay uses `TESTIMONIAL_INTERVAL_MS` (7000ms) in `animations/testimonials.js`; the visible carousel advances automatically, with manual swipe support. Autoplay pauses off-screen, when a quote link has keyboard focus, during a swipe, in a hidden tab, or when reduced motion is requested. The gallery still holds each image for 3s and slides in 500ms.
- Desktop, tablet and mobile variants rebuild their ScrollTriggers on breakpoint changes. Cleanup is scoped to the homepage with useGSAP. Reduced-motion preferences skip motion while allowing navigation and scroll-stage content to remain usable.
- The hosted Framer homepage was inspected at desktop width from hero to footer, including the original right-to-left case study stack, testimonials, services/Why-us stage states, gallery and footer. The implementation is a GSAP reconstruction, not a frame-identical Framer export.


## Component-first refactor

- The shared SiteLayout, Header, Footer, PageContainer, global design and assets are unchanged.
- Awards: one set of six records and one responsive ticker, instead of 72 generated repeated lists.
- Customers: one seven-item testimonial dataset, one shared testimonial-card/slider implementation, and one dataset of 16 client logos. Responsive wrappers continue to match the established desktop/tablet/mobile layout.
- Studio photos: six sequences, 22 declared photos, one CarouselFrame and PhotoCarousel implementation. Only the first slide is repeated at the end for the seamless three-second-hold/500ms-slide loop.
- Case studies: four records with desktop and compact variants and shared card components. Compact links use the corresponding existing desktop case-study URL; the duplicated tablet title typo is removed.
- Services: data-driven desktop cards and links, with the shared compact card tree instead of separate duplicate phone/tablet implementations.
- Shared HomeText and BackgroundImage primitives replace repeated font/style boilerplate. Retain legacy structural class names needed for CSS and GSAP. Pruned 391 unused generated selectors and unused SVG definitions.
- Animations are split into focused modules in animations/, with one plugin-registration module and a scoped coordinator. Motion constants and the previous mobile fixes are retained.

## Refactor verification

- Production build and five Node data-integrity tests passed.
- Chromium checks at 390px, 810px and 1440px: no page-level horizontal overflow, all three Why-us states (forward and reverse), service and case-study ScrollTrigger stages, all seven testimonial cards, and six gallery tile dimensions. All seven mobile quotes and author details fit in the reserved track. No page errors in those checks. Stage and card-layout checks used reduced motion for deterministic verification.
- Compared with the previous mobile-fix revision: JSX lines 13,042 → 2,014; homepage source bytes 2,282,575 → 550,824; production JS 2,026.52 kB → 680.71 kB; production CSS 222.54 kB → 192.14 kB. Raw sizes exclude assets, build artifacts, and node_modules. These are source/bundle measurements, not Lighthouse or load-time claims.
- No new runtime dependencies or framework changes. Other routes are not yet migrated.

## Scroll pacing and testimonial update

- Equal-length stage intervals replace rounded stage selection; the first and last cards now receive the same scroll distance as the intervening cards. No scroll locking or queued catch-up animations are introduced.
- Testimonial arrow markup, listeners and related CSS are removed. One shared viewport-aware 7-second timer replaces the separate mobile and desktop timing branches.
- Two additional Node tests cover the three- and four-card stage mapping in both directions.
