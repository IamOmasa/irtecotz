// Runs before every build. Gets the published content from Contentful and saves it to
// src/generated/content.json. Any content type with nothing published yet uses content/site.json.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import { slugify, inline, blocksToHtml, esc } from './lib.mjs'

if (existsSync('.env')) process.loadEnvFile('.env')
const env = process.env
const space = env.CONTENTFUL_SPACE_ID || env.VITE_CONTENTFUL_SPACE_ID
const token = env.CONTENTFUL_ACCESS_TOKEN || env.VITE_CONTENTFUL_ACCESS_TOKEN
const host = env.CONTENTFUL_CDA_URL || 'https://cdn.contentful.com'
const local = JSON.parse(await readFile('content/site.json', 'utf8'))
const sizes = JSON.parse(await readFile('content/photo-sizes.json', 'utf8'))

const image = (v) => {
  if (!v) return null
  if (v.photo) {
    const s = sizes[v.photo]
    if (!s) throw new Error(`Photo "${v.photo}" is not in content/photo-sizes.json`)
    return { alt: v.alt, width: s.w, height: s.h, sources: s.widths.map((w) => ({ w, src: `photos/${v.photo}-${w}.webp` })) }
  }
  const f = v.fields?.file
  if (!f?.details?.image) return null
  const { width, height } = f.details.image
  const url = f.url.replace(/^\/\//, 'https://')
  const widths = [640, 1280, 1920].filter((w) => w < width)
  if (!widths.length || width < 1900) widths.push(Math.min(width, 1920))
  return {
    alt: v.fields.description || v.fields.title || '', width, height,
    sources: widths.map((w) => ({ w, src: `${url}?w=${w}&fm=webp&q=75` })),
  }
}

const richText = (doc) => documentToHtmlString(doc, {
  renderNode: {
    // The page title is the only h1
    'heading-1': (n, next) => `<h2>${next(n.content)}</h2>`,
    'heading-2': (n, next) => (next(n.content).trim() ? `<h2>${next(n.content)}</h2>` : ''),
    'embedded-asset-block': (n) => {
      const img = image(n.data.target)
      if (img) return `<img src="${esc(img.sources.at(-1).src)}" alt="${esc(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy">`
      const f = n.data.target?.fields
      return f?.file ? `<p><a href="https:${esc(f.file.url)}">${esc(f.title)}</a></p>` : ''
    },
  },
})
const body = (v) => (Array.isArray(v) ? blocksToHtml(v) : v ? richText(v) : '')

async function entries(type) {
  if (!space || !token) return []
  const items = []
  const assets = new Map(), linked = new Map()
  for (let skip = 0; ; skip += 100) {
    const url = `${host}/spaces/${space}/environments/${env.CONTENTFUL_ENVIRONMENT || 'master'}/entries?content_type=${type}&include=2&limit=100&skip=${skip}`
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    const data = await res.json()
    if (res.status === 400 && JSON.stringify(data).includes('unknownContentType')) return []
    // Stop the build on any other error, so the last good version of the site stays online.
    if (!res.ok) throw new Error(`Contentful answered ${res.status} for "${type}": ${data.message}`)
    data.includes?.Asset?.forEach((a) => assets.set(a.sys.id, a))
    ;[...(data.includes?.Entry || []), ...data.items].forEach((e) => linked.set(e.sys.id, e))
    items.push(...data.items)
    if (items.length >= data.total) break
  }
  const resolve = (v) => {
    if (Array.isArray(v)) return v.map(resolve)
    if (v?.sys?.type === 'Link') return (v.sys.linkType === 'Asset' ? assets : linked).get(v.sys.id)
    if (v && typeof v === 'object' && !v.sys) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x)]))
    return v
  }
  return items.map((i) => ({ createdAt: i.sys.createdAt, updatedAt: i.sys.updatedAt, ...resolve(i.fields) }))
}

const used = {}
async function get(type) {
  const remote = await entries(type)
  used[type] = remote.length ? `Contentful (${remote.length})` : 'content/site.json'
  if (remote.length) return remote
  return [local[type]].flat()
}
const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999)
const noDuplicates = (type, list) => {
  const seen = new Set()
  for (const { slug, title } of list) {
    if (!slug || seen.has(slug)) throw new Error(`${type} "${title}" needs its own web address (slug)`)
    seen.add(slug)
  }
  return list
}

const [settings] = await get('siteSettings')
const [focus] = await get('currentFocus')
const out = {
  // Fields left empty in Contentful stay empty on the site
  site: { name: local.siteSettings.name, fullName: local.siteSettings.fullName, ...settings, heroPhoto: image(settings.heroPhoto) || image(local.siteSettings.heroPhoto) },
  focus: { ...focus, photo: image(focus.photo) },
  programmes: noDuplicates('Programme', (await get('programme')).sort(byOrder).map((p) => ({ ...p, photo: image(p.photo), body: body(p.body) }))),
  projects: noDuplicates('Project', (await get('project')).map((p) => ({
    title: p.title, slug: p.slug || slugify(p.title).slice(0, 80).replace(/-$/, ''), category: p.category, year: p.year, status: p.status, location: p.location,
    summary: (p.description || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
    body: p.body ? body(p.body) : (p.description || '').split(/\n{2,}/).map((x) => `<p>${inline(x)}</p>`).join(''),
    photo: image(p.coverImage), createdAt: p.createdAt, updatedAt: p.updatedAt,
  })).sort((a, b) => (b.year || 0) - (a.year || 0) || (b.createdAt || '').localeCompare(a.createdAt || ''))),
  posts: noDuplicates('Article', (await get('blogPost')).map((p) => ({
    title: p.title, slug: p.slug, category: p.category, author: p.author, excerpt: p.excerpt || '',
    date: (p.publishedDate || p.createdAt || '').slice(0, 10), body: body(p.body), photo: image(p.coverImage), updatedAt: p.updatedAt,
  })).sort((a, b) => b.date.localeCompare(a.date))),
  team: (await get('teamMember')).sort(byOrder).map((t) => ({ ...t, photo: image(t.photo) })),
  networks: (await get('network')).sort(byOrder),
  needs: (await get('supportNeed')).sort(byOrder),
  publications: (await get('publication')).sort((a, b) => (b.year || 0) - (a.year || 0)).map((p) => ({
    title: p.title, description: p.description, year: p.year,
    url: typeof p.file === 'string' ? p.file : p.file?.fields?.file ? `https:${p.file.fields.file.url}` : p.link,
  })).filter((p) => p.url),
  siteUrl: (env.SITE_URL || env.URL || 'https://irtecotz.org').replace(/\/$/, ''),
}
await mkdir('src/generated', { recursive: true })
await writeFile('src/generated/content.json', JSON.stringify(out))
console.table(used)
