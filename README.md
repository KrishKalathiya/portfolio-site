# Krish Kalathiya’s portfolio

Run `npm ci` and `npm run dev` to work locally. Run `npm run lint` and `npm test` to build the site and verify its static HTML, metadata, and sitemap. Run `npm run preview` to serve the production build.

Astro writes a complete HTML document for each page to `dist/`, along with `robots.txt`, `sitemap.xml`, and a 404 page. Serve the static files with clean URLs so that `/work` resolves to `work.html`. The Vercel configuration enables this.

The canonical domain defaults to the repository’s Vercel production address. To use a custom domain, set `PORTFOLIO_SITE_URL` to its HTTPS origin before building. The canonical links, profile data, and sitemap will all use it.

Edit role and project descriptions in `src/data/content.js` and the page titles and search descriptions in `src/data/pages.js`.
