export type Lang = "en" | "zh";

export type Localized = {
  en: string;
  zh: string;
};

export type LocalizedList = {
  en: string[];
  zh: string[];
};

export interface ProfileLink {
  labelKey:
    | "common.email"
    | "common.github"
    | "common.scholar"
    | "common.orcid"
    | "common.linkedin";
  href: string;
  external?: boolean;
}

export interface Profile {
  name: Localized;
  affiliation: Localized;
  location: Localized;
  bio: Localized;
  links: ProfileLink[];
}

export interface NewsItem {
  date: string;
  text: Localized;
  href?: string;
  kind?: "paper" | "talk" | "award" | "general";
}

export interface EducationEntry {
  institution: Localized;
  degree: Localized;
  major: Localized;
  start: string;
  end?: string;
  location: Localized;
  gpa?: string;
  advisor?: string;
  courses?: LocalizedList;
  note?: Localized;
}

export interface ExperienceEntry {
  title: Localized;
  organization: Localized;
  start: string;
  end?: string;
  location?: Localized;
  supervisor?: string;
  highlights: LocalizedList;
}

export interface Award {
  name: Localized;
  award: Localized;
  year: number;
  organizer?: Localized;
}

export interface TimelineItem {
  date: string;
  title: string;
  subtitle?: string;
  body?: string;
  bullets?: string[];
  meta?: string;
}

export type NavKey =
  | "nav.home"
  | "nav.publications"
  | "nav.projects"
  | "nav.blog"
  | "nav.news";
