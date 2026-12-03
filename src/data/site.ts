import type { Lang, Localized, NavKey } from "../lib/types";

export const site = {
  /**
   * SAMPLE BUILD FLAG.
   * All profile, publication, project, award, and contact data in this
   * repository is illustrative. Set this to false only after every field
   * listed in CONTENT_TODO.md has been replaced with verified information.
   */
  isSample: true,
  name: { en: "Juste", zh: "Juste" } satisfies Localized,
  affiliation: {
    en: "Sichuan University",
    zh: "四川大学",
  } satisfies Localized,
  location: { en: "Chengdu, China", zh: "中国 · 成都" } satisfies Localized,
  email: "dongheuser@gmail.com",
  github: "https://github.com/justeHe",
  scholar: "https://scholar.google.com/citations?user=Wu9lvkAAAAAJ",
  orcid: "https://orcid.org/0009-0008-8857-3116",
  nav: [
    { key: "nav.home", path: "" },
    { key: "nav.publications", path: "publications" },
    { key: "nav.projects", path: "projects" },
    { key: "nav.blog", path: "blog" },
    { key: "nav.news", path: "news" },
  ] satisfies { key: NavKey; path: string }[],
} as const;

export function siteName(lang: Lang): string {
  return site.name[lang];
}
