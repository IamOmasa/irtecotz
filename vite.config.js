import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { writeFileSync, readFileSync } from 'node:fs'

const read = () => JSON.parse(readFileSync('src/generated/content.json', 'utf8'))

export default defineConfig({
  plugins: [vue()],
  base: process.env.VITE_PREVIEW ? './' : '/',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  ssgOptions: {
    // Every programme, project and article becomes its own ready-made HTML page.
    includedRoutes(paths) {
      const c = read()
      return [
        ...paths.filter((p) => !p.includes(':')),
        ...c.programmes.map((p) => `/programmes/${p.slug}`),
        ...c.projects.map((p) => `/projects/${p.slug}`),
        ...c.posts.map((p) => `/news/${p.slug}`),
      ]
    },
    onFinished() {
      const c = read()
      const page = (path, date) => `<url><loc>${c.siteUrl}${path}</loc>${date ? `<lastmod>${date.slice(0, 10)}</lastmod>` : ''}</url>`
      const urls = [
        ...['/', '/about', '/programmes', '/projects', '/news', '/get-involved', '/resources', '/contact'].map((p) => page(p)),
        ...c.programmes.map((p) => page(`/programmes/${p.slug}`, p.updatedAt)),
        ...c.projects.map((p) => page(`/projects/${p.slug}`, p.updatedAt)),
        ...c.posts.map((p) => page(`/news/${p.slug}`, p.updatedAt || p.date)),
      ]
      writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
      writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${c.siteUrl}/sitemap.xml\n`)
    },
  },
})
