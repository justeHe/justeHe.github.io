import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentRoot = path.join(root, "src", "content");
const problems = [];
const warnings = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : "";
}

function field(fm, key) {
  const match = fm.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
  if (!match) return undefined;
  return match[1].trim().replace(/^["']|["']$/g, "");
}

function parseArray(value) {
  if (!value) return [];
  const inner = value.replace(/^\[|\]$/g, "");
  return inner
    .split(",")
    .map((item) => item.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function checkPair(kind, enFile, zhFile) {
  const en = read(enFile);
  const zh = read(zhFile);
  const enFm = frontmatter(en);
  const zhFm = frontmatter(zh);
  const enKey = field(enFm, "translationKey");
  const zhKey = field(zhFm, "translationKey");

  if (!enKey || !zhKey) {
    problems.push(`${kind}: missing translationKey in ${path.relative(root, enFile)} or ${path.relative(root, zhFile)}`);
    return;
  }
  if (enKey !== zhKey) {
    problems.push(`${kind}: translationKey mismatch ${enKey} vs ${zhKey}`);
    return;
  }

  if (kind === "project") {
    for (const key of ["category", "github", "featured", "order"]) {
      const enValue = field(enFm, key) ?? "";
      const zhValue = field(zhFm, key) ?? "";
      if (enValue !== zhValue) {
        problems.push(`${kind} ${enKey}: "${key}" differs (${enValue} vs ${zhValue})`);
      }
    }
    const enTags = parseArray(field(enFm, "tags")).sort().join("|");
    const zhTags = parseArray(field(zhFm, "tags")).sort().join("|");
    if (enTags !== zhTags) {
      problems.push(`${kind} ${enKey}: tags differ`);
    }
  }
}

for (const kind of ["blog", "projects"]) {
  for (const lang of ["en", "zh"]) {
    const dir = path.join(contentRoot, kind, lang);
    const files = walk(dir).filter((file) => file.endsWith(".md"));
    const keys = new Map();
    for (const file of files) {
      const fm = frontmatter(read(file));
      const key = field(fm, "translationKey");
      if (!key) {
        problems.push(`${kind}/${lang}: ${path.relative(root, file)} has no translationKey`);
        continue;
      }
      if (keys.has(key)) {
        problems.push(`${kind}/${lang}: duplicate translationKey "${key}"`);
      }
      keys.set(key, file);
      if (read(file).includes("TODO_OWNER")) {
        problems.push(`${kind}/${lang}: ${path.relative(root, file)} still contains TODO_OWNER`);
      }
      if (field(fm, "math") === "true" && !read(file).includes("$")) {
        warnings.push(`${kind}/${lang}: ${path.relative(root, file)} is marked math but has no $`);
      }
    }

    const other = lang === "en" ? "zh" : "en";
    const otherFiles = walk(path.join(contentRoot, kind, other)).filter((file) => file.endsWith(".md"));
    const otherKeys = new Map();
    for (const file of otherFiles) {
      const key = field(frontmatter(read(file)), "translationKey");
      if (key) otherKeys.set(key, file);
    }
    for (const key of keys.keys()) {
      if (!otherKeys.has(key)) {
        warnings.push(`${kind}: "${key}" exists in ${lang} but not ${other}`);
      }
    }
  }

  const enFiles = walk(path.join(contentRoot, kind, "en")).filter((file) => file.endsWith(".md"));
  const zhByKey = new Map();
  for (const file of walk(path.join(contentRoot, kind, "zh")).filter((f) => f.endsWith(".md"))) {
    const key = field(frontmatter(read(file)), "translationKey");
    if (key) zhByKey.set(key, file);
  }
  for (const enFile of enFiles) {
    const key = field(frontmatter(read(enFile)), "translationKey");
    if (!key) continue;
    const zhFile = zhByKey.get(key);
    if (zhFile) checkPair(kind === "blog" ? "blog" : "project", enFile, zhFile);
  }
}

/* Publications are single records with bilingual summaries. */
for (const file of walk(path.join(contentRoot, "publications")).filter((f) => /\.(yaml|yml|json)$/.test(f))) {
  const text = read(file);
  for (const key of ["title", "year", "type", "status"]) {
    if (!new RegExp(`^${key}:`, "m").test(text)) {
      problems.push(`publication ${path.basename(file)}: missing "${key}"`);
    }
  }
  if (!/summary:\s*[\s\S]*?\ben:/.test(text) || !/summary:\s*[\s\S]*?\bzh:/.test(text)) {
    problems.push(`publication ${path.basename(file)}: missing bilingual summary`);
  }
  if (text.includes("TODO_OWNER")) {
    problems.push(`publication ${path.basename(file)}: still contains TODO_OWNER`);
  }
}

console.log(`Content checks: ${problems.length} problem(s), ${warnings.length} warning(s).`);
for (const warning of warnings) console.warn(`  warn  ${warning}`);
for (const problem of problems) console.error(`  error ${problem}`);
if (problems.length > 0) process.exit(1);
