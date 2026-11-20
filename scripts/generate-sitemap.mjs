import { writeFileSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const SITE_URL = "https://jaruejohnson.com"

const staticPages = [
  { loc: "/", priority: "1.0" },
  { loc: "/blog/", priority: "0.9" },
  { loc: "/projects/", priority: "0.7" },
]

const projectSlugs = [
  "cypher-ai-tooling",
  "decypher",
  "nexus-nexusos",
  "cmd-cloud",
  "dothething-dev",
]

async function main() {
  const { articles } = await import("../data/articles.ts")

  const urls = [
    ...staticPages.map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}${p.loc}</loc>\n    <priority>${p.priority}</priority>\n    <changefreq>${p.loc === "/" ? "weekly" : "monthly"}</changefreq>\n  </url>`,
    ),
    ...articles.map(
      (a) =>
        `  <url>\n    <loc>${SITE_URL}/blog/${a.slug}/</loc>\n    <lastmod>${a.date}</lastmod>\n    <priority>0.8</priority>\n    <changefreq>monthly</changefreq>\n  </url>`,
    ),
    ...projectSlugs.map(
      (slug) =>
        `  <url>\n    <loc>${SITE_URL}/projects/${slug}/</loc>\n    <priority>0.6</priority>\n    <changefreq>monthly</changefreq>\n  </url>`,
    ),
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`

  const outPath = resolve(__dirname, "../public/sitemap.xml")
  writeFileSync(outPath, sitemap)
  console.log(`Sitemap written: ${urls.length} URLs`)
}

main()
