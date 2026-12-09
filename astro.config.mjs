import { defineConfig } from 'astro/config'

export default defineConfig({
  site: process.env.PORTFOLIO_SITE_URL || 'https://portfolio-site-zeta-ten.vercel.app',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
})
