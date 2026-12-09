import { pages } from '../data/pages.js'

export function GET({ site }) {
  const urls = Object.keys(pages).map(path => `  <url><loc>${new URL(path, site)}</loc></url>`)
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml' } })
}
