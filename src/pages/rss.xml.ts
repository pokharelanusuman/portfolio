import type { APIRoute } from "astro";
import { blogPosts } from "../data/blog";
import { escapeXml } from "../utils/xml";

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site URL is required to generate the RSS feed.");
  }

  const items = blogPosts
    .map((post) => {
      const url = new URL(`/blog/${post.slug}`, site).href;
      const pubDate = new Date(`${post.datePublished}T00:00:00Z`).toUTCString();

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${pubDate}</pubDate>
      <dc:creator>Anusuman Pokharel</dc:creator>
    </item>`;
    })
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Anusuman Pokharel — Blog</title>
    <link>${escapeXml(site.href)}</link>
    <description>Technical notes and practical ideas on software development, IT, and technology.</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
