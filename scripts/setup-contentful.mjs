// Run once: npm run setup:contentful
// Creates the forms editors use in Contentful and fills them with the starting text and photos from content/site.json.
// It is safe to run again: existing fields and existing entries are never changed or deleted.
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { blocksToRichText, slugify } from './lib.mjs'

if (existsSync('.env')) process.loadEnvFile('.env')
const { env } = process
const space = env.CONTENTFUL_SPACE_ID || env.VITE_CONTENTFUL_SPACE_ID
const token = env.CONTENTFUL_MANAGEMENT_TOKEN
if (!space || !token) { console.error('Add VITE_CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN to the .env file first.'); process.exit(1) }
const api = `${env.CONTENTFUL_CMA_URL || 'https://api.contentful.com'}/spaces/${space}/environments/${env.CONTENTFUL_ENVIRONMENT || 'master'}`
const uploadApi = `${env.CONTENTFUL_UPLOAD_URL || 'https://upload.contentful.com'}/spaces/${space}/uploads`
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function call(method, url, { body, version, type, raw } = {}) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url.startsWith('http') ? url : api + url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': raw ? 'application/octet-stream' : 'application/vnd.contentful.management.v1+json',
        ...(version ? { 'X-Contentful-Version': String(version) } : {}),
        ...(type ? { 'X-Contentful-Content-Type': type } : {}),
      },
      body: raw || (body ? JSON.stringify(body) : undefined),
    })
    if (res.status === 429 && attempt < 8) { await wait(1000 * (attempt + 1)); continue }
    if (res.status === 404 && method === 'GET') return null
    const text = await res.text()
    const data = text ? JSON.parse(text) : {}
    if (!res.ok) throw new Error(`${method} ${url}: ${res.status} ${data.message} ${JSON.stringify(data.details || '')}`)
    return data
  }
}

const f = (id, name, type, o = {}) => ({ id, name, type, required: false, localized: false, ...o })
const line = (id, name, o) => f(id, name, 'Symbol', o)
const text = (id, name, o) => f(id, name, 'Text', o)
const photo = (id, name) => f(id, name, 'Link', { linkType: 'Asset', validations: [{ linkMimetypeGroup: ['image'] }] })
const list = (id, name) => f(id, name, 'Array', { items: { type: 'Symbol' } })
const must = { required: true }
const slug = (required) => line('slug', 'Web address (small letters and dashes)', { required, validations: [{ unique: true }, { regexp: { pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' } }] })
const order = f('order', 'Order on the page (1 = first)', 'Integer')

const types = {
  siteSettings: ['Website settings', 'heroTitle', 'Home page headline, phone, email, address and social links. Keep only one.', [
    line('heroTitle', 'Home page headline', must), text('heroText', 'Home page introduction', must), photo('heroPhoto', 'Home page photo'), text('intro', 'What we do: introduction'),
    text('mission', 'Mission'), text('vision', 'Vision'), text('aim', 'Aim'), line('registration', 'Registration'),
    f('founded', 'Year founded', 'Integer'), line('phone', 'Phone'), line('phone2', 'Second phone'), line('whatsapp', 'WhatsApp'), line('email', 'Email'), line('address', 'Address'), line('branches', 'Branches'), line('officeHours', 'Office hours'),
    line('facebook', 'Facebook link'), line('linkedin', 'LinkedIn link'), line('x', 'X link'), line('instagram', 'Instagram link')]],
  currentFocus: ['Current focus', 'title', 'The main theme for the year, shown on the home page. Keep only one.', [line('title', 'Title', must), line('period', 'Year', must), text('summary', 'Summary', must), list('objectives', 'Objectives'), photo('photo', 'Photo')]],
  programme: ['Programme', 'title', 'A main area of work. Each one gets its own page.', [line('title', 'Title', must), slug(true), text('summary', 'One-sentence summary', must), photo('photo', 'Photo'), list('activities', 'What we do'), f('body', 'Full text', 'RichText'), order]],
  project: ['Project', 'title', 'A project. Each one gets its own page.', [line('title', 'Title', must), slug(false), text('description', 'Short description'), line('category', 'Subject'), f('year', 'Year', 'Integer'), line('status', 'Status', { validations: [{ in: ['Ongoing', 'Completed'] }] }), line('location', 'Location'), photo('coverImage', 'Photo'), f('body', 'Full text', 'RichText')]],
  blogPost: ['News or guide', 'title', 'An article for the News page. Use the category "Farming guide" to show it under Resources too.', [line('title', 'Title', must), slug(true), text('excerpt', 'One-sentence summary'), photo('coverImage', 'Photo'), line('category', 'Category'), line('author', 'Author'), f('publishedDate', 'Date', 'Date'), f('body', 'Full text', 'RichText')]],
  teamMember: ['Team member', 'name', 'A person on the About page.', [line('name', 'Name', must), line('role', 'Role', must), text('bio', 'Short description'), photo('photo', 'Photo'), order]],
  network: ['Network or partner', 'name', 'An organization IRTECO belongs to.', [line('name', 'Name', must), line('description', 'Short description'), line('website', 'Website'), order]],
  supportNeed: ['Activity needing support', 'title', 'A row on the Get involved page. Unpublish it when it is funded.', [line('title', 'Title', must), line('who', 'Who it reaches and how long', must), f('amountEur', 'Amount in euros', 'Integer'), order]],
  publication: ['Report or brochure', 'title', 'A download or link on the Resources page.', [line('title', 'Title', must), line('description', 'Short description'), f('year', 'Year', 'Integer'), f('file', 'File', 'Link', { linkType: 'Asset' }), line('link', 'Or a web link')]],
}

const locale = (await call('GET', '/locales')).items.find((l) => l.default).code
const models = {}
for (const [id, [name, displayField, description, fields]] of Object.entries(types)) {
  const old = await call('GET', `/content_types/${id}`)
  const missing = fields.filter((x) => !old?.fields.some((o) => o.id === x.id))
  if (old && !missing.length) { models[id] = old; console.log(`${name}: ready`); continue }
  const body = old ? { name: old.name, description: old.description, displayField: old.displayField, fields: [...old.fields, ...missing.map((x) => ({ ...x, required: false }))] } : { name, description, displayField, fields }
  const saved = await call('PUT', `/content_types/${id}`, { body, version: old?.sys.version })
  models[id] = await call('PUT', `/content_types/${id}/published`, { version: saved.sys.version })
  console.log(`${name}: ${old ? `added ${missing.map((m) => m.id).join(', ')}` : 'created'}`)
}

const assets = {}
async function asset(id, title, alt, path, contentType) {
  if (assets[id]) return assets[id]
  const link = { sys: { type: 'Link', linkType: 'Asset', id } }
  let a = await call('GET', `/assets/${id}`)
  if (!a) {
    const up = await call('POST', uploadApi, { raw: await readFile(path) })
    a = await call('PUT', `/assets/${id}`, { body: { fields: { title: { [locale]: title }, description: { [locale]: alt }, file: { [locale]: { contentType, fileName: path.split('/').pop(), uploadFrom: { sys: { type: 'Link', linkType: 'Upload', id: up.sys.id } } } } } } })
  }
  if (!a.fields.file[locale].url) {
    await call('PUT', `/assets/${id}/files/${locale}/process`, { version: a.sys.version })
    for (let i = 0; i < 30 && !a.fields.file[locale].url; i++) { await wait(1000); a = await call('GET', `/assets/${id}`) }
    if (!a.fields.file[locale].url) throw new Error(`Contentful did not finish processing ${path}. Run this again.`)
  }
  if (!a.sys.publishedVersion) await call('PUT', `/assets/${id}/published`, { version: a.sys.version })
  return (assets[id] = link)
}

const local = JSON.parse(await readFile('content/site.json', 'utf8'))
const sizes = JSON.parse(await readFile('content/photo-sizes.json', 'utf8'))
for (const type of Object.keys(types)) {
  const existing = []
  for (let page; !page || existing.length < page.total;) {
    page = await call('GET', `/entries?content_type=${type}&limit=100&skip=${existing.length}`)
    existing.push(...page.items)
    if (!page.items.length) break
  }
  // Your own projects are kept as they are; the starting ones are only for an empty list.
  if (existing.length && type !== 'blogPost') { console.log(`${type}: ${existing.length} already there, left alone`); continue }
  const allowed = new Set(models[type].fields.map((x) => x.id))
  let n = 0
  for (const [i, item] of [local[type]].flat().entries()) {
    const key = item.slug || slugify(item.title || item.name || type)
    if (item.slug && existing.some((e) => e.fields.slug?.[locale] === item.slug)) continue
    const fields = {}
    for (const [k, v] of Object.entries({ ...item, ...(allowed.has('order') ? { order: i + 1 } : {}) })) {
      if (!allowed.has(k) || v === '' || v == null) continue
      let value = v
      if (k === 'body') value = blocksToRichText(v)
      else if (v.photo) value = await asset(`photo-${v.photo}`, v.photo.replace(/-/g, ' '), v.alt, `public/photos/${v.photo}-${sizes[v.photo].widths.at(-1)}.webp`, 'image/webp')
      else if (k === 'file') value = await asset(slugify(v.split('/').pop()), item.title, item.description, `public${v}`, 'application/pdf')
      fields[k] = { [locale]: value }
    }
    const id = `${type}-${key}`.slice(0, 64)
    const entry = (await call('GET', `/entries/${id}`)) || (await call('PUT', `/entries/${id}`, { body: { fields }, type }))
    if (!entry.sys.publishedVersion) await call('PUT', `/entries/${id}/published`, { version: entry.sys.version })
    n++
  }
  console.log(`${type}: ${n} added`)
}
console.log('Done. Open app.contentful.com to edit the website.')
