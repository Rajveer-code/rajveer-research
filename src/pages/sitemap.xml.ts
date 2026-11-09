import type { APIRoute } from "astro";
import { absolute, latestUpdate, paperPath, papersInOrder } from "../data/seo";

// Generated from the same data as the pages, so the sitemap cannot drift from the site.
// Lists canonical URLs only: no redirects, no 404.
export const GET: APIRoute = () => {
  const entries = [
    { path: "/", lastmod: latestUpdate },
    { path: "/research/", lastmod: latestUpdate },
    ...papersInOrder.map((p) => ({ path: paperPath(p), lastmod: p.updated })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <url><loc>${absolute(e.path)}</loc><lastmod>${e.lastmod}</lastmod></url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
