import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Generates sitemap.xml from the configurable VITE_SITE_URL value.
 *
 * Sitemaps require absolute URLs, so the sitemap is only written when a site
 * URL is configured. With no URL set, the build emits no sitemap at all rather
 * than publishing a placeholder domain. No production domain is hardcoded
 * anywhere — the project lead supplies the approved domain at deploy time.
 *
 * robots.txt is never generated here: the static public/robots.txt is used, and
 * `Sitemap:` is appended to it only when a sitemap was actually written.
 */
function seoFilesPlugin(siteUrl) {
  const clean = (siteUrl || '').replace(/\/+$/, '')
  const routesPath = path.resolve('seo/routes.json')

  return {
    name: 'sparkpro-seo-files',
    apply: 'build',
    closeBundle() {
      const { routes } = JSON.parse(fs.readFileSync(routesPath, 'utf-8'))
      const outDir = path.resolve('dist')
      if (!fs.existsSync(outDir)) return

      const absolute = Boolean(clean)
      const toUrl = (route) => (absolute ? `${clean}${route}` : route)

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map(
          (route) =>
            `  <url><loc>${toUrl(route.path)}</loc>` +
            `<changefreq>${route.changefreq}</changefreq>` +
            `<priority>${route.priority}</priority></url>`,
        ),
        '</urlset>',
        '',
      ].join('\n')

      // Sitemaps need absolute URLs. Without a configured site URL, emit none.
      if (!absolute) {
        const staleSitemap = path.join(outDir, 'sitemap.xml')
        if (fs.existsSync(staleSitemap)) fs.unlinkSync(staleSitemap)
        console.log('\n  seo-files: no sitemap written (VITE_SITE_URL not set)')
        return
      }

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf-8')

      // Point robots.txt at the sitemap, but only now that one exists.
      const robotsPath = path.join(outDir, 'robots.txt')
      const robots = fs.readFileSync(robotsPath, 'utf-8').replace(/\s*$/, '')
      fs.writeFileSync(robotsPath, `${robots}\nSitemap: ${clean}/sitemap.xml\n`, 'utf-8')

      console.log(`\n  seo-files: sitemap + robots for ${clean}`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), seoFilesPlugin(env.VITE_SITE_URL)],
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      allowedHosts: true,
    },
  }
})
