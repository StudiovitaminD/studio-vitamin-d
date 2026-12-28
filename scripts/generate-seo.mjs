// Run after the existing Vite production build. No extra runtime dependencies.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import { resolve, dirname, join } from 'node:path'
import { SITE_URL, getPageSEO, staticRoutes, routeAliases, seoMetaTags } from '../src/data/seo.mjs'

const args = process.argv.slice(2)
const option = name => {
  const index = args.indexOf(name)
  return index === -1 ? undefined : args[index + 1]
}
const outDir = resolve(option('--out-dir') || 'dist')
const indexFile = join(outDir, 'index.html')
const source = await readFile(indexFile, 'utf8')
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const json = value => JSON.stringify(value).replace(/</g, '\\u003c')

function cleanHead(html) {
  return html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head => head
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*>/gi, tag => /(?:name|property)\s*=\s*["']?(?:description|robots|vd-cms-entry|og:(?:title|description|type|site_name|url|image)|twitter:(?:card|title|description|image))(?=["'\s/>])/i.test(tag) ? '' : tag)
    .replace(/<link\b[^>]*>/gi, tag => /\brel\s*=\s*["']?canonical(?=["'\s/>])/i.test(tag) ? '' : tag)
    .replace(/<script\b[^>]*\bid\s*=\s*["']vd-site-schema["'][^>]*>[\s\S]*?<\/script>/gi, ''))
}
const shell = cleanHead(source).replace(/<html\b[^>]*>/i, tag =>
  /\blang\s*=/.test(tag) ? tag : tag.replace(/>$/, ' lang="en">'))
if (!/<\/head>/i.test(shell)) throw Error('Built index.html is missing its head.')

function renderHead(seo) {
  const tags = [`<title>${escape(seo.title)}</title>`]
  for (const [attr, key, content] of seoMetaTags(seo)) {
    tags.push(`<meta ${attr}="${escape(key)}" content="${escape(content)}" data-vd-seo>`)
  }
  if (seo.url) tags.push(`<link rel="canonical" href="${escape(seo.url)}">`)
  if (seo.structuredData) tags.push(`<script id="vd-site-schema" type="application/ld+json">${json(seo.structuredData)}</script>`)
  return shell.replace(/<\/head>/i, () => `\n${tags.join('\n')}\n</head>`)
}

const pages = new Map([...staticRoutes, ...routeAliases, '/cms', '/404', '/case-study/404'].map(route => [route, getPageSEO(route)]))
const entriesFile = option('--cms-json')
if (entriesFile) {
  const entries = JSON.parse(await readFile(resolve(entriesFile), 'utf8'))
  if (!Array.isArray(entries)) throw Error('CMS JSON must be an array of published entries.')
  for (const entry of entries) {
    if (entry.status !== 'Published' || !['Blog', 'Work'].includes(entry.kind) || !entry.title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug || '')) continue
    const prefix = entry.kind === 'Blog' ? '/blogs' : '/case-study'
    const route = prefix + '/' + entry.slug
    pages.set(route, getPageSEO(route, entry))
  }
}

for (const [route, seo] of pages) {
  const file = route === '/' ? indexFile : join(outDir, route.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, renderHead(seo))
}

// A neutral SPA fallback for dynamic routes not included in a CMS export.
// Do not give it the homepage canonical or noindex all potential CMS pages.
const fallback = getPageSEO('/')
fallback.url = undefined
fallback.structuredData = null
await writeFile(join(outDir, '200.html'), renderHead(fallback))
// Serve this shell with HTTP 404 for unknown non-CMS paths.
await writeFile(join(outDir, '404.html'), renderHead(getPageSEO('/404')))

const canonicalUrls = [...new Set([...pages.values()].filter(seo => !seo.noindex && seo.url).map(seo => seo.url))]
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  canonicalUrls.map(url => `  <url><loc>${escape(url)}</loc></url>`).join('\n') + '\n</urlset>\n'
await writeFile(join(outDir, 'sitemap.xml'), sitemap)

const robotsFile = join(outDir, 'robots.txt')
let robots = 'User-agent: *\nAllow: /\n'
try { await access(robotsFile); robots = await readFile(robotsFile, 'utf8') } catch {}
if (!robots.includes(SITE_URL + '/sitemap.xml')) robots = robots.trimEnd() + '\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n'
await writeFile(robotsFile, robots)
console.log(`SEO: generated ${pages.size} route HTML shells and ${canonicalUrls.length} canonical sitemap URLs; CMS details: ${entriesFile ? 'manifest supplied' : 'not supplied'}.`)
