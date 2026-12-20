import { project } from './config/project.js'

const isGithubPages = process.env.DEPLOY_ENV === 'GH_PAGES'
const baseURL = isGithubPages ? '/todo-nuxt/' : '/'

export default defineNuxtConfig({
  modules: ['@vite-pwa/nuxt'],
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: project.lang },
      title: project.name,
      meta: [
        { name: 'description', content: project.description },
        { name: 'theme-color', content: project.themeColor },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: project.name },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: project.name },
        { property: 'og:title', content: project.name },
        { property: 'og:description', content: project.description },
        { property: 'og:url', content: project.url },
        { property: 'og:image', content: project.ogImage }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: `${baseURL}${project.favicon}` },
        { rel: 'apple-touch-icon', href: `${baseURL}icon-512.png`, sizes: '512x512' }
      ]
    }
  },
  css: ['bootstrap/dist/css/bootstrap.min.css'],
  // One static page: no separate payload file, which would fail to load offline
  experimental: { payloadExtraction: false },
  compatibilityDate: '2026-12-20',
  // Adds the .nojekyll file that GitHub Pages needs to serve /_nuxt
  nitro: isGithubPages ? { preset: 'github_pages' } : {},
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: project.name,
      short_name: 'todo-nuxt',
      description: project.description,
      lang: project.lang,
      theme_color: project.themeColor,
      background_color: '#ffffff',
      display: 'standalone',
      // Same start URL as before, so already installed copies stay the same app
      start_url: `${baseURL}?standalone=true`,
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    },
    generateSW: {
      globPatterns: ['**/*.{js,css,html,png}'],
      // GitHub Pages may answer these with an error, which would stop the service worker from installing
      globIgnores: ['200.html', '404.html']
    }
  }
})
