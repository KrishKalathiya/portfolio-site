import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { pages } from '../src/data/pages.js'

const dist = new URL('../dist/', import.meta.url)
const read = name => readFile(new URL(name, dist), 'utf8')

test('the sitemap and each HTML response describe the same crawlable pages', async () => {
  const robots = await read('robots.txt')
  assert.match(robots, /User-agent: \*\s+Allow: \//)
  const sitemap = new URL(robots.match(/^Sitemap: (.+)$/m)[1])
  assert.equal(sitemap.pathname, '/sitemap.xml')
  const xml = await read('sitemap.xml')
  const locations = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1])
  assert.deepEqual(locations, Object.keys(pages).map(path => new URL(path, sitemap).href))

  for (const [path, page] of Object.entries(pages)) {
    const html = await read(path === '/' ? 'index.html' : path.slice(1) + '.html')
    const canonical = new URL(path, sitemap).href
    assert.ok(html.includes(`<title>${page.title}</title>`), path)
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path)
    assert.doesNotMatch(html, /name="robots" content="noindex"/)
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? ''
    const heading = main.match(/<h1\b[^>]*>([\s\S]+?)<\/h1>/)?.[1]
    assert.ok(heading?.replace(/<[^>]+>/g, '').trim(), path)
    assert.match(main, /<p\b[^>]*>[\s\S]+?<\/p>/, path)
    const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)
    assert.equal(JSON.parse(json[1]).url, canonical)
  }
  assert.match(await read('404.html'), /name="robots" content="noindex"/)
})
