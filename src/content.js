import content from './generated/content.json'
export const { site, focus, programmes, projects, posts, team, networks, needs, publications, siteUrl } = content
export const phones = [site.phone, site.phone2].filter(Boolean)
export const digits = (s = '') => s.replace(/\D/g, '')
export const asset = (src) => (/^https?:/.test(src) ? src : import.meta.env.BASE_URL + src.replace(/^\//, ''))
export const longDate = (d) =>
  d ? new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''
