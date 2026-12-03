import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "./types";

export type BlogEntry = CollectionEntry<"blogEn"> | CollectionEntry<"blogZh">;
export type ProjectEntry =
  | CollectionEntry<"projectsEn">
  | CollectionEntry<"projectsZh">;
export type PublicationEntry = CollectionEntry<"publications">;

export async function getBlogPosts(lang: Lang): Promise<BlogEntry[]> {
  const entries =
    lang === "en"
      ? await getCollection("blogEn")
      : await getCollection("blogZh");
  return entries
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjects(lang: Lang): Promise<ProjectEntry[]> {
  const entries =
    lang === "en"
      ? await getCollection("projectsEn")
      : await getCollection("projectsZh");
  return entries
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => {
      if (a.data.featured !== b.data.featured) {
        return a.data.featured ? -1 : 1;
      }
      const aOrder = a.data.order ?? 999;
      const bOrder = b.data.order ?? 999;
      if (aOrder !== bOrder) return aOrder - bOrder;
      const aDate = a.data.date?.getTime() ?? 0;
      const bDate = b.data.date?.getTime() ?? 0;
      if (aDate !== bDate) return bDate - aDate;
      return a.data.title.localeCompare(b.data.title);
    });
}

export async function getPublications(): Promise<PublicationEntry[]> {
  const entries = await getCollection("publications");
  return entries.sort((a, b) => {
    if (a.data.year !== b.data.year) return b.data.year - a.data.year;
    return a.data.title.localeCompare(b.data.title);
  });
}

export async function findBlogTranslation(
  lang: Lang,
  translationKey: string,
): Promise<BlogEntry | undefined> {
  const entries =
    lang === "en"
      ? await getCollection("blogEn")
      : await getCollection("blogZh");
  return entries.find(
    (entry) => !entry.data.draft && entry.data.translationKey === translationKey,
  );
}
