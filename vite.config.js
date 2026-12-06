import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import workstreams from './src/pages/workstreamsData.js'
import generalFaqs from './src/pages/faqData.js'
import knowledgeHubItems from './src/pages/knowledgeHubItems.js'
import { GOOGLE_SITE_VERIFICATION } from './src/analytics.js'

const SITE = 'https://licentic.com'

// Structured data (JSON-LD) so search engines and AI assistants can read the FAQs and services.
const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
const serviceLd = (w) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: w.name,
  description: w.summary,
  url: `${SITE}/workstreams/${w.slug}`,
  serviceType: w.name,
  provider: { '@type': 'Organization', name: 'Licentic', url: SITE },
  areaServed: 'Middle East',
})
const breadcrumbLd = (w) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Workstreams', item: `${SITE}/workstreams` },
    { '@type': 'ListItem', position: 3, name: w.name, item: `${SITE}/workstreams/${w.slug}` },
  ],
})

// Pages that get their own title, description and link preview.
// At build time a copy of index.html is written for each (for example workstreams.html),
// so search engines and link previews (LinkedIn, WhatsApp) show the right page.
// Netlify serves /workstreams from workstreams.html automatically.
const pageMeta = [
  {
    file: 'workstreams.html',
    url: 'https://licentic.com/workstreams',
    title: 'Workstreams | Licentic',
    description:
      'Five advisory workstreams: IT spend and usage optimization, project spend optimization, architecture review, regulatory readiness, and IT financial planning.',

    jsonLd: [faqLd(generalFaqs)],
  },
  {
    file: 'knowledge-hub.html',
    url: 'https://licentic.com/knowledge-hub',
    title: 'Knowledge Hub | Licentic',
    description:
      'Guides and tools on how software is licensed, counted and optimized, including The Licensing Map.',
  },
  {
    file: 'cookie-policy.html',
    url: `${SITE}/cookie-policy`,
    title: 'Cookie Policy | Licentic',
    description: 'How licentic.com uses cookies for visitor analytics, and how to change your choice.',
  },
  // One page per Knowledge Hub resource, written to knowledge-hub/<slug>.html
  ...knowledgeHubItems.map((i) => ({
    file: `knowledge-hub/${i.slug}.html`,
    url: `${SITE}/knowledge-hub/${i.slug}`,
    title: i.seoTitle ? `${i.seoTitle} | Licentic` : `${i.title} | Licentic Knowledge Hub`,
    description: i.metaDescription || i.summary,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: i.seoTitle || i.title,
        description: i.metaDescription || i.summary,
        url: `${SITE}/knowledge-hub/${i.slug}`,
        author: { '@type': 'Organization', name: 'Licentic', url: SITE },
        publisher: { '@type': 'Organization', name: 'Licentic', url: SITE },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Knowledge Hub', item: `${SITE}/knowledge-hub` },
          { '@type': 'ListItem', position: 3, name: i.seoTitle || i.title, item: `${SITE}/knowledge-hub/${i.slug}` },
        ],
      },
      ...(i.faqs ? [faqLd(i.faqs)] : []),
    ],
  })),
  // One service page per workstream, written to workstreams/<slug>.html
  ...workstreams.map((w) => ({
    file: `workstreams/${w.slug}.html`,
    url: `${SITE}/workstreams/${w.slug}`,
    title: `${w.name} | Licentic`,
    description: w.metaDescription,
    jsonLd: [serviceLd(w), faqLd(w.faqs), breadcrumbLd(w)],
  })),
]

// Every public page, for sitemap.xml
const sitemapUrls = [
  `${SITE}/`,
  `${SITE}/workstreams`,
  ...workstreams.map((w) => `${SITE}/workstreams/${w.slug}`),
  `${SITE}/knowledge-hub`,
  ...knowledgeHubItems.map((i) => `${SITE}/knowledge-hub/${i.slug}`),
  `${SITE}/cookie-policy`,
]

function pageMetaPlugin() {
  let outDir
  return {
    name: 'licentic-page-meta',
    apply: 'build',
    // Google Search Console ownership tag (set in src/analytics.js)
    transformIndexHtml(html) {
      if (!GOOGLE_SITE_VERIFICATION) return html
      return html.replace('</head>', `  <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />\n  </head>`)
    },
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const p of pageMeta) {
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${p.title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${p.description}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${p.url}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${p.url}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${p.title}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${p.description}"`)
          .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${p.title}"`)
          .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${p.description}"`)
          .replace(
            '</head>',
            (p.jsonLd || [])
              .map((d) => `    <script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>\n`)
              .join('') + '  </head>'
          )
        const target = path.join(outDir, p.file)
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.writeFileSync(target, html)
      }
      const today = new Date().toISOString().slice(0, 10)
      const sitemap =
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        sitemapUrls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
        '\n</urlset>\n'
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageMetaPlugin()],
})
