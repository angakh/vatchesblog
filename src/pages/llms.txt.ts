import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";

// llms.txt: a plain-text, Markdown-formatted guide to the site for LLMs and agents
// (https://llmstxt.org). Generated from the posts, so it stays current on every build.
export const GET: APIRoute = async () => {
  const site = config.site.url.replace(/\/$/, "");
  const posts = getSortedPosts(await getCollection("posts"));
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

  const lines = [
    `# ${config.site.title}`,
    "",
    `> ${config.site.description}. A blog about AI and emerging tech by Vatché Chamlian, with the occasional detour into philosophy and ethics.`,
    "",
    "## Posts",
    "",
    ...posts.map(
      ({ id, filePath, data }) =>
        `- [${oneLine(data.title)}](${site}${getPostUrl(id, filePath, config.site.lang)}): ${oneLine(data.description)}`
    ),
    "",
    "## Optional",
    "",
    `- [About](${site}/about.html)`,
    `- [RSS feed](${site}/feed.xml)`,
    `- [Sitemap](${site}/sitemap-index.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
