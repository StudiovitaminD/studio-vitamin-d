# Studio Vitamin D — SEO setup

This ZIP contains the full optimized src, plus an optional build-time SEO script.
Copy src and scripts/generate-seo.mjs into your existing project. Do not replace
your existing package.json, Assets, public, or Vite configuration.

## Build

Update the existing package.json build command to run the SEO generator after
the existing build command (keep any other build steps):
```json
"build": "vite build && node scripts/generate-seo.mjs"
```
If your Vite output directory differs, pass --out-dir your-directory.
Keep your production domain https://www.vitamin-d.in; the source of truth is
src/data/seo.mjs. Update it before building for a different canonical domain.

The generator creates static route HTML *shells* with unique metadata, canonical
URLs, Open Graph/Twitter tags and JSON-LD, plus robots.txt and sitemap.xml.
It does not render the React body at build time. For full HTML rendering and
better crawler coverage, plan a separate SSG/SSR migration.

## CMS details and existing live URLs

Export a JSON array of publicly published CMS rows using the existing CMS
content model (kind, slug, title, status, updated, content.summary,
content.cover). Save the export locally, not in public; do not include draft
or private data. Run:
```sh
npm run build
node scripts/generate-seo.mjs --cms-json published-content.json
```
Or include the --cms-json argument directly in your build script.
The generator includes only published Blog and Work rows with valid slugs.
CMS pages added after build receive client-side metadata on load; regenerate
the sitemap and static shells whenever published content changes. No CMS data
or credentials were supplied with src, so the default sitemap lists only the
known public static routes, including collection pages. Compare the generated
URLs against the existing Framer sitemap and preserve existing indexed URLs;
configure redirects for intentional URL changes before replacing the live site.

## Hosting

Configure hosting to prioritize existing static route files
(e.g. /services/index.html) ahead of SPA rewrites. For unmatched dynamic paths
use the generated neutral 200.html fallback, not the root index.html (whose
canonical is the homepage). Hosting configuration is provider-specific; test
both slash and non-slash URLs. The canonical origin deliberately uses www.
For unknown non-CMS paths, configure the host to serve `dist/404.html` with
HTTP status 404. The React fallback renders the custom 404 page at the original
URL, without a canonical or JSON-LD and with a noindex directive. If the host
uses a generic SPA rewrite, the 404 UI still renders but the server may return
HTTP 200. Keep exactly one-segment CMS detail routes under /blogs, /blog,
/case-study and /work routed to 200.html when no generated shell exists; the CMS
checks live published entries, and confirmed missing entries display the same
404 UI. A true HTTP 404 for unknown CMS slugs requires a server-side lookup or
a published-route manifest used by the hosting layer.
The admin /cms shell has noindex; do not disallow it in robots.txt if you
want crawlers to read the noindex directive. Authentication must remain on.

The build preserves existing robots.txt directives and adds the sitemap URL if
needed. Review any existing Disallow rules and verify the final sitemap rather
than blindly replacing the live site sitemap.

## Checks before deployment

- Confirm source-of-page HTML contains exactly one canonical for every static
  public page, plus unique title and description.
- Verify sitemap URLs return 200 and point to the desired canonical host.
- Test the CMS published articles with the actual backend and rerun the build
  with the published-only manifest.
- Provide an approved absolute, publicly accessible branded social card image
  for static pages; no guessed or placeholder share image is included.
- Validate structured data with Google Rich Results Test / Schema Markup Validator.
  FAQ JSON-LD is preserved but rich results are not guaranteed.
- Verify actual assets, fonts, performance and mobile layout before deployment.
- Submit sitemap in Google Search Console, check URL Inspection and indexing.
- Monitor rankings/index coverage/Core Web Vitals after migration.
