/**
 * Very small Markdown-to-text helper for search previews and metadata.
 * It is not a renderer: headings, code, math, and links are simply flattened.
 */
export function stripMarkdown(markdown: string, limit = 480): string {
  let text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]*\$/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_~`>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length > limit) {
    text = `${text.slice(0, limit).replace(/\s+\S*$/, "")}…`;
  }
  return text;
}
