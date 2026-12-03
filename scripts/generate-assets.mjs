// WARNING: this script overwrites the sample OG images in
// public/. Do not run it after replacing those files with real images.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const chromeCandidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!chrome) {
  console.error("Chrome/Chromium not found. Set CHROME_PATH and retry.");
  process.exit(1);
}

const tmp = path.join(root, ".tmp", "assets");
fs.mkdirSync(tmp, { recursive: true });
fs.mkdirSync(path.join(root, "public", "og"), { recursive: true });

const chromeArgs = [
  "--headless",
  "--disable-gpu",
  "--no-sandbox",
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-crash-reporter",
  "--disable-breakpad",
  "--disable-dev-shm-usage",
  "--hide-scrollbars",
  `--user-data-dir=${path.join(tmp, "chrome-profile")}`,
];

function renderPng(name, svg, output) {
  const svgPath = path.join(tmp, `${name}.svg`);
  fs.writeFileSync(svgPath, svg, "utf8");
  execFileSync(
    chrome,
    [
      ...chromeArgs,
      "--window-size=1200,630",
      "--virtual-time-budget=2000",
      `--screenshot=${path.join(root, output)}`,
      pathToFileURL(svgPath).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`png   ${output}`);
}

function ogSvg(lang) {
  const zh = lang === "zh";
  const name = zh ? "何栋" : "Dong He";
  const role = zh ? "计算机科学研究员" : "Computer Science Researcher";
  const affiliation = zh
    ? "四川大学匹兹堡学院"
    : "Sichuan University – Pittsburgh Institute";
  const location = zh ? "中国 · 成都" : "Chengdu, China";
  const font = zh
    ? `"Songti SC", "Noto Serif CJK SC", serif`
    : `Georgia, "Times New Roman", serif`;
  const sansFont = `-apple-system, "PingFang SC", "Helvetica Neue", sans-serif`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f6f2"/>
  <rect x="0" y="0" width="1200" height="8" fill="#647568"/>
  <circle cx="1020" cy="120" r="220" fill="#efe8dc" opacity="0.7"/>
  <circle cx="1080" cy="560" r="160" fill="#e4eae2" opacity="0.8"/>
  <text x="84" y="168" font-family='${sansFont}' font-size="18" letter-spacing="3.2" fill="#647568">${zh ? "个人学术主页" : "ACADEMIC HOMEPAGE"}</text>
  <text x="80" y="330" font-family='${font}' font-size="120" fill="#292927">${name}</text>
  <line x1="84" y1="380" x2="700" y2="380" stroke="#deddd7" stroke-width="1"/>
  <text x="84" y="434" font-family='${sansFont}' font-size="28" fill="#292927">${role}</text>
  <text x="84" y="480" font-family='${sansFont}' font-size="21" fill="#6b6a63">${affiliation}</text>
  <text x="84" y="522" font-family='ui-monospace, Menlo, monospace' font-size="15" letter-spacing="1.5" fill="#8b8a82">${location} · justehe.github.io</text>
  <text x="1030" y="205" text-anchor="middle" font-family='${font}' font-size="92" fill="#4f5e53" opacity="0.85">${zh ? "何" : "DH"}</text>
</svg>`;
}

renderPng("og-en", ogSvg("en"), "public/og/default-en.png");
renderPng("og-zh", ogSvg("zh"), "public/og/default-zh.png");

console.log("assets generated");
