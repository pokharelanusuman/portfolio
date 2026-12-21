import type { APIRoute } from "astro";
import { blogPosts } from "../data/blog";
import { projects } from "../data/projects";
import { escapeXml } from "../utils/xml";

const staticPaths = ["/", "/cv", "/projects", "/blog", "/seeds-group", "/contact"];

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site URL is required to generate the sitemap.");
  }

  const paths = [
    ...staticPaths,
    ...projects.map((project) => `/projects/${project.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];
  const entries = paths
    .map((path) => `<url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`)
    .join("\n  ");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${entries}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
