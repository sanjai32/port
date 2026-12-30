import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Public address of the site. Vercel provides its production domain at build time. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (host ? `https://${host}` : '')).replace(/\/+$/, '')

/** Fills the address into index.html and writes robots.txt and sitemap.xml. */
function siteAddress() {
  return {
    name: 'site-address',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (siteUrl) return html.replaceAll('__SITE_URL__', siteUrl)
        // No known address: drop the tags that need an absolute URL.
        return html
          .replace(/^.*(rel="canonical"|property="og:url"|"url": ).*__SITE_URL__.*\n/gm, '')
          .replaceAll('__SITE_URL__', '')
      },
    },
    generateBundle() {
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      emit('robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`)
      if (siteUrl) {
        emit(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
        )
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteAddress()],
  server: { host: true },
  preview: { host: true },
})
