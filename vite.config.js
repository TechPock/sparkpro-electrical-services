import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Writes robots.txt and sitemap.xml into dist/ using the configurable
 * VITE_SITE_URL value. No production domain is hardcoded anywhere — when the
 * variable is empty the files fall back to relative paths, and the project lead
 * supplies the approved domain at deploy time.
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

      const robots = [
        'User-agent: *',
        'Allow: /',
        '',
        '# Concept project prototype — frontend only',
        `Sitemap: ${toUrl('/sitemap.xml')}`,
        '',
      ].join('\n')

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf-8')
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots, 'utf-8')

      // Debug line so the reviewer can see which base was used
      console.log(`\n  seo-files: ${absolute ? clean : 'relative URLs (VITE_SITE_URL not set)'}`)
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
