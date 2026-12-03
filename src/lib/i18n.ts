import { ui, type UIKey } from "../i18n/ui";
import type { Lang } from "./types";
import { stripBase, withBase } from "./base";

export const locales: Lang[] = ["en", "zh"];
export const defaultLocale: Lang = "en";

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "zh" : "en";
}

export function translate(
  lang: Lang,
  key: UIKey,
  vars?: Record<string, string | number>,
): string {
  let value: string = ui[lang]?.[key] ?? ui.en[key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, String(replacement));
    }
  }
  return value;
}

export type Translate = (
  key: UIKey,
  vars?: Record<string, string | number>,
) => string;

export function useTranslations(lang: Lang): Translate {
  return (key, vars) => translate(lang, key, vars);
}

/** Build a localized, base-aware path such as `/en/research/`. */
export function localePath(lang: Lang, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return withBase(clean ? `${lang}/${clean}/` : `${lang}/`);
}

/** Swap the language segment of a pathname while keeping its identity. */
export function swapLocalePath(pathname: string, target: Lang): string {
  const local = stripBase(pathname);
  const swapped = local.replace(/^\/(?:en|zh)(?=\/|$)/, `/${target}`);
  return withBase(swapped);
}

export function htmlLang(lang: Lang): string {
  return lang === "zh" ? "zh-CN" : "en";
}
