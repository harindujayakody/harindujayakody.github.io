import type { APIContext } from "astro";
import { getPosts, getImagine, categoryUrl, allSeries, seriesUrl } from "../lib/posts";
import { freeTools, toolsUpdated } from "../data/free-tools";
import { statusCodes } from "../data/http-status-codes";
import { codeUrl, httpTool } from "../lib/http-status";

// Indexable pages only: tag pages and search are noindex, so they stay out.
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const imagine = await getImagine();
  const latest = posts[0] ? (posts[0].data.updated ?? posts[0].data.date) : new Date();
  const entries: [string, Date][] = [
    ["/", latest],
    ["/blog/", latest],
    ["/projects/", new Date()],
    ["/timeline/", new Date()],
    // Tool pages use their real "updated" date, so lastmod only moves when a tool changes.
    ["/free-tools/", toolsUpdated],
    ...freeTools.map((t): [string, Date] => [t.href, t.updated]),
    ...statusCodes.map((s): [string, Date] => [codeUrl(s.code), httpTool.updated]),
    ...[...new Set(posts.map((p) => p.data.category))].map((c): [string, Date] => [categoryUrl(c), latest]),
    ...allSeries(posts)
      .filter((s) => s.parts.length > 1)
      .map(({ name, parts }): [string, Date] => [seriesUrl(name), new Date(Math.max(...parts.map((p) => +(p.data.updated ?? p.data.date))))]),
    ...posts.map((p): [string, Date] => [`/blog/${p.id}/`, p.data.updated ?? p.data.date]),
    ...(imagine.length ? [["/imagine/", imagine[0].data.date] as [string, Date]] : []),
    ...imagine.map((x): [string, Date] => [`/imagine/${x.id}/`, x.data.date]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([path, d]) => `  <url><loc>${new URL(path, site)}</loc><lastmod>${d.toISOString()}</lastmod></url>`).join("\n")}
</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
