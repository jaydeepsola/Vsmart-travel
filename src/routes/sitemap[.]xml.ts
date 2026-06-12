import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { destinations } from "@/lib/destinations";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPaths = ["/", "/packages", "/destinations", "/corporate", "/blog", "/contact"];
        const dynamicPaths = destinations.map((d) => `/packages/${d.slug}`);
        const all = [...staticPaths, ...dynamicPaths];

        const urls = all
          .map((p) =>
            `  <url>\n    <loc>${p}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
