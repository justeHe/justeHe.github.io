import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const base = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");

if (!fs.existsSync(dist)) {
  console.error("dist/ not found. Run `pnpm build` first.");
  process.exit(1);
}

function walk(dir) {
  const entries = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) entries.push(...walk(full));
    else entries.push(full);
  }
  return entries;
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const problems = [];
let checked = 0;

function stripBase(urlPath) {
  if (base && (urlPath === base || urlPath.startsWith(`${base}/`))) {
    return urlPath.slice(base.length) || "/";
  }
  return urlPath;
}

function resolve(pathname) {
  let clean = pathname.split("#")[0].split("?")[0];
  try {
    clean = decodeURIComponent(clean);
  } catch {
    /* keep raw */
  }
  clean = stripBase(clean);
  if (clean === "" || clean === "/") return path.join(dist, "index.html");

  const relative = clean.replace(/^\/+/, "");
  const target = path.join(dist, relative);
  const candidates = [
    target,
    path.join(target, "index.html"),
    `${target}.html`,
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const attrs = [
    ...html.matchAll(/\b(?:href|src)="([^"]+)"/g),
  ].map((match) => match[1]);

  for (const raw of attrs) {
    if (
      /^(?:https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(raw) ||
      raw === ""
    ) {
      continue;
    }
    checked += 1;
    if (!resolve(raw)) {
      problems.push(`${path.relative(root, file)} -> ${raw}`);
    }
  }

  if (!/<title>[^<]+<\/title>/.test(html)) {
    problems.push(`${path.relative(root, file)} -> missing <title>`);
  }
  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    problems.push(`${path.relative(root, file)} -> missing meta description`);
  }
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) {
    problems.push(`${path.relative(root, file)} -> missing canonical`);
  }
}

console.log(`Checked ${checked} internal references in ${htmlFiles.length} HTML files.`);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log("All internal references resolve.");
