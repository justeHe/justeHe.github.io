import type { Lang } from "./types";

function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

export function formatDate(
  value: Date | string,
  lang: Lang,
  style: "long" | "short" = "long",
): string {
  const date = toDate(value);
  const locale = lang === "zh" ? "zh-CN" : "en-US";
  const options: Intl.DateTimeFormatOptions =
    style === "long"
      ? { year: "numeric", month: "long", day: "numeric" }
      : { year: "numeric", month: "short", day: "numeric" };
  return new Intl.DateTimeFormat(locale, options).format(date);
}

/** Compact month format used by the news list: 2026.11 */
export function formatMonth(value: Date | string): string {
  if (typeof value === "string") {
    const match = value.match(/^(\d{4})-(\d{2})/);
    if (match) return `${match[1]}.${match[2]}`;
  }
  const date = toDate(value);
  return `${date.getUTCFullYear()}.${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** Compact date format: 2026.11.27 */
export function formatCompactDate(value: Date | string): string {
  if (typeof value === "string") {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) return `${match[1]}.${match[2]}.${match[3]}`;
  }
  const date = toDate(value);
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join(".");
}

/** Month range for education / experience: 2022.09 — 2026.06 */
export function formatRange(
  start: string,
  end?: string,
  nowLabel = "Now",
): string {
  const from = formatMonth(start);
  const to = end
    ? end.toLowerCase() === "now"
      ? nowLabel
      : formatMonth(end)
    : "";
  return to ? `${from} — ${to}` : from;
}

export function formatYear(value: number | string): string {
  return String(value);
}
