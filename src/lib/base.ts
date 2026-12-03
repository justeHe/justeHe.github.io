export const BASE = import.meta.env.BASE_URL;

/** Prefix a site-relative path with Astro's configured base path. */
export function withBase(path: string): string {
  if (!path) return BASE;
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, "");
  return `${BASE}${clean}`.replace(/\/{2,}/g, "/");
}

/** Remove the configured base path from a URL pathname. */
export function stripBase(pathname: string): string {
  if (BASE === "/") return pathname;
  if (pathname === BASE) return "/";
  return pathname.startsWith(BASE)
    ? `/${pathname.slice(BASE.length)}`.replace(/\/{2,}/g, "/")
    : pathname;
}

export function isExternal(href: string): boolean {
  return /^(https?:)?\/\//i.test(href);
}
