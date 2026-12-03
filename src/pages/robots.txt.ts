import type { APIContext } from "astro";
import { site } from "../data/site";

export async function GET({ site: siteUrl }: APIContext) {
  const origin = siteUrl ?? new URL("https://justehe.github.io");
  const sitemap = new URL(
    `${import.meta.env.BASE_URL}sitemap-index.xml`,
    origin,
  ).href;

  const body = site.isSample
    ? [
        "User-agent: *",
        "Disallow: /",
        "",
        "# Preview build with sample content. Remove this disallow block",
        "# by setting site.isSample to false before launch.",
        "",
      ].join("\n")
    : [
        "User-agent: *",
        "Allow: /",
        "",
        `Sitemap: ${sitemap}`,
        "",
      ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
