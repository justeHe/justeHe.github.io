/**
 * Approximate reading time for mixed English / Chinese text.
 * English: ~220 words per minute. Chinese: ~400 characters per minute.
 */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const cjk = body.match(/[\u3400-\u9fff\uf900-\ufaff]/g)?.length ?? 0;
  const latin = body
    .replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " ")
    .match(/[A-Za-z0-9][A-Za-z0-9'-]*/g)?.length ?? 0;
  return Math.max(1, Math.ceil(cjk / 400 + latin / 220));
}
