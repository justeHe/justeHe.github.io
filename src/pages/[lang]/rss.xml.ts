import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getBlogPosts } from "../../lib/content";
import { locales, localePath, useTranslations } from "../../lib/i18n";
import type { Lang } from "../../lib/types";

export function getStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = useTranslations(lang);
  const posts = await getBlogPosts(lang);
  const site = context.site ?? new URL("https://justehe.github.io");

  return rss({
    title: t("meta.blogTitle"),
    description: t("meta.blogDescription"),
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: new URL(localePath(lang, `blog/${post.id}`), site).href,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>${lang === "zh" ? "zh-cn" : "en-us"}</language>`,
  });
}
