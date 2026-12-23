import { site } from '../src/lib/constants'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import { renderPage } from '../src/App'
import { codes, pathFor } from '../src/i18n/config'

const template = await readFile('dist/index.html', 'utf8')
for (const code of codes) {
  const dir = 'dist' + pathFor(code)
  // Render the same root as hydrateRoot so React generates identical accessibility IDs.
  const markup = renderToString(renderPage(code))
  // React 19 puts metadata and image preloads before the page content.
  const head = markup.match(/^(?:(?:<link |<meta )[^>]*>|<title>[^<]*<\/title>)*/)?.[0]
  if (!head?.includes('<title>') || !template.includes('<div id="root"></div>'))
    throw new Error('Invalid prerender template')
  const html = template
    .replace('lang="en"', `lang="${code}"`)
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => `<div id="root">${markup.slice(head.length)}</div>`)
  await mkdir(dir, { recursive: true })
  await writeFile(dir + 'index.html', html)
}

const urls = codes.map((code) => `  <url><loc>${site}${pathFor(code)}</loc></url>`)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)
await writeFile(
  'dist/robots.txt',
  `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`,
)
