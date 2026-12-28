# Studio Vitamin-D

Shared frontend foundation for the Studio Vitamin-D site rebuild.

## Start development

```bash
npm install
npm run dev
```

## Shared layout contract

`main` owns the reusable site chrome:

- `src/components/Header.jsx` — desktop navigation and mobile menu
- `src/components/Footer.jsx` — link footer and contact panel
- `src/components/PageContainer.jsx` — responsive canvas for individual pages
- `src/components/SiteLayout.jsx` — composes all shared elements

Create page-specific sections as children of `SiteLayout` (or inside a route once routing is added). Avoid editing the shared header or footer in feature branches unless the change is intentional for the whole website.

## Branch workflow

Before beginning a page on `dev-1` or `dev-2`:

```bash
git switch dev-1 # or dev-2
git pull origin main
```

When the page is ready, merge the branch into `main` through a pull request.

## Homepage integration

The supplied repository remains a React/Vite project. The homepage is added to the existing layout, not a separate Next.js application:

```
App.jsx
  └─ SiteLayout
       ├─ Header
       ├─ PageContainer (main)
       │    └─ HomePage
       └─ Footer
```

Homepage code is in `src/pages/home/`. The page composes section components, reusable presentation components and independent animation modules:

```
src/pages/home/
├── HomePage.jsx          # composition only
├── sections/             # responsive page sections
├── components/           # shared cards, typography, media and carousel markup
├── data/                 # services, case studies, customers, awards, studio photos
├── animations/           # GSAP ScrollTrigger, Flip, reveals, sliders, tickers
├── useHomeInteractions.js # scoped setup and cleanup
├── home.css              # page integration + responsive overrides
├── home-layout.css       # retained compatibility layout (pruned)
└── home-fonts.css
```

Edit content in the relevant `data/` file rather than changing repeated JSX. Reuse `HomeText`, `BackgroundImage`, `CaseStudyCard`, `CarouselFrame`, and the section-specific gallery/testimonial components. Homepage-only compatibility classes remain intentionally scoped to this page; do not import its legacy CSS into new routes. The original website's media and fonts are local in `public/assets/`. Homepage styles are scoped to `.home-page` and preserve the existing shared styles. Full-bleed homepage sections stay inside the existing PageContainer's max-width canvas.

The only change to the supplied shared CSS is a small menu-state correction (a closed mobile menu previously showed its implicit grid rows, and the desktop menu button did not display the same menu). The five existing shared component files are unchanged.

Run `npm ci`, then `npm run dev`, `npm test` (content and media integrity), or `npm run build`. See `docs/HOME_MIGRATION.md` for verification and outstanding migration items.


## GSAP homepage animation

The homepage uses `gsap`, `@gsap/react`, ScrollTrigger and Flip (bundled with GSAP). Existing sticky CSS controls positioning; ScrollTrigger tracks scroll stages and Flip animates the original responsive variant positions. On desktop, service cards enter from the left and case-study cards enter from the right, overlapping their predecessors; compact layouts use their existing vertical card positions. Why-us text fades in with GSAP. All three sections use equal per-card scroll intervals: 140svh on desktop/tablet, 150svh on phones. Adjust `--home-stage-scroll` in `home.css` to tune the scroll distance and the duration constants in `animations/scrollScenes.js` to tune the transition speed. Hero entrances, viewport reveals, customer testimonial and photo gallery transitions, and logo tickers use GSAP tweens. CSS still controls layout and simple hover/focus styles. Testimonials auto-advance every seven seconds in view, with no arrow controls and with swipe support. Adjust `TESTIMONIAL_INTERVAL_MS` in `animations/testimonials.js` to tune the interval. The gallery holds each image for three seconds, then slides for half a second.

To adjust the card pace, edit `--home-four-stage-height` and `--home-three-stage-height` in `src/pages/home/home.css`, and `CARD_SLIDE_DURATION` (seconds) in `src/pages/home/animations/scrollScenes.js`. ScrollTrigger recreates its scene triggers at the site's existing responsive breakpoints. No global scroll hijacking or router changes are necessary.

The published homepage at https://www.vitamin-d.in/ was used as the motion reference. The responsive layout, existing content, and earlier gallery timing are preserved rather than importing the Framer animation runtime.


## 404 handling

Unknown paths and confirmed missing CMS details render the shared, responsive
404 page inside the existing SiteLayout. The production build now automatically
runs the existing SEO generator, including a noindex `dist/404.html` shell.
See SEO-SETUP.md for host-specific routing and HTTP status guidance.
