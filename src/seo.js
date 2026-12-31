import { useHead } from '@unhead/vue'
import { site, siteUrl } from './content'

// Sets the title, description, sharing card and structured data for a page.
export function useSeo({ title, description, path, image, type = 'website', schema = [], crumbs = [], noindex = false }) {
  const url = siteUrl + path
  const full = path === '/' ? title : `${title} | ${site.name}`
  const text = description.length > 160 ? `${description.slice(0, 157).replace(/\s+\S*$/, '')}…` : description
  const src = image?.sources?.at(-1)?.src
  const picture = src && /^https?:/.test(src) ? src : `${siteUrl}/${src || 'share.jpg'}`
  const trail = crumbs.length && {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl + p })),
  }
  useHead({
    title: full,
    link: noindex ? [] : [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: text },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:site_name', content: site.name },
      { property: 'og:type', content: type },
      { property: 'og:title', content: full },
      { property: 'og:description', content: text },
      { property: 'og:url', content: url },
      { property: 'og:image', content: picture },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [...schema, trail].filter(Boolean) }).replace(/</g, '\\u003c'),
    }],
  })
}
