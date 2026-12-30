#!/usr/bin/env node
/**
 * Writes src/lib/page-dates.ts: the date each page's content last really changed,
 * used as <lastmod> in sitemap.xml.
 *
 * Why: the sitemap used the build time for every URL, so after each deploy all
 * pages claimed to be new. Google ignores lastmod when it is not accurate, and
 * then cannot tell which pages are actually new. With real dates, a new or
 * changed page stands out the day it ships.
 *
 * How a page's date is found (read-only git, safe to run any time):
 *   - the files in its own folder under src/app (not subfolders),
 *   - plus every file its page.tsx imports from @/lib or @/components that at
 *     most 3 pages import (page-specific content such as es-receipt.ts or
 *     profit-margin-calculator-tool.tsx; shared engines and site chrome do not count),
 *   - plus EXTRA_DEPS below (shared content files that hold a page's copy),
 *   - for pages in a TRANSLATIONS group (src/lib/i18n.ts), the newest date in the
 *     group, because adding or changing a translation changes the hreflang links.
 * A file with uncommitted changes counts as changed today (the owner's PC commits
 * every evening). Dynamic routes ([slug]) get one date for the pattern, e.g. "/templates/*".
 *
 * Run after changing pages:  node scripts/page-dates.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP = path.join("src", "app");
const OUT = path.join("src", "lib", "page-dates.ts");
const SHARED_LIMIT = 3;
const SKIP_DIRS = new Set(["api", "blog"]);

/** Shared engines that a few pages import directly; a change there is not a content change of those pages. */
const IGNORE = new Set(["src/components/business-doc-generator.tsx"]);

/** A page that imports the key also depends on these files. */
const EXTRA_DEPS = {
  "src/components/doc-generator-page.tsx": ["src/lib/business-docs.ts"],
};

const rel = (p) => p.split(path.sep).join("/");

function git(args) {
  return execFileSync("git", ["--no-optional-locks", ...args], { cwd: ROOT, encoding: "utf8" });
}

function localDate(d = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function findPages(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (dir === APP && SKIP_DIRS.has(e.name)) continue;
      findPages(full, out);
    } else if (e.name === "page.tsx") out.push(rel(full));
  }
  return out;
}

function routeOf(pageFile) {
  const parts = pageFile.replace(/^src\/app\/?/, "").split("/").slice(0, -1);
  const route = parts.map((s) => (s.startsWith("[") ? "*" : s)).join("/");
  return route ? `/${route}` : "";
}

function resolveImport(spec) {
  if (!spec.startsWith("@/")) return null;
  const base = path.join("src", spec.slice(2));
  for (const ext of [".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    if (existsSync(base + ext)) return rel(base + ext);
  }
  return null;
}

function importsOf(file) {
  const src = readFileSync(file, "utf8");
  const found = new Set();
  for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
    const r = resolveImport(m[1]);
    if (r) found.add(r);
  }
  return [...found];
}

function translationGroups() {
  const src = readFileSync(path.join("src", "lib", "i18n.ts"), "utf8");
  const start = src.indexOf("export const TRANSLATIONS");
  const block = src.slice(start, src.indexOf("];", start));
  const groups = [];
  for (const g of block.matchAll(/\{([^{}]*)\}/g)) {
    const paths = [...g[1].matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);
    if (paths.length > 1) groups.push(paths);
  }
  return groups;
}

const pages = findPages(APP).sort();
const pageImports = new Map(pages.map((p) => [p, importsOf(p)]));
const importCount = new Map();
for (const list of pageImports.values()) for (const f of list) importCount.set(f, (importCount.get(f) ?? 0) + 1);

// Uncommitted or untracked files count as changed today.
const dirty = new Set();
for (const line of git(["status", "--porcelain", "--untracked-files=all"]).split("\n")) {
  if (line.length > 3) dirty.add(line.slice(3).trim().replace(/^"|"$/g, "").split(" -> ").pop());
}
const today = localDate();

function dateOf(files) {
  if (files.some((f) => dirty.has(f))) return today;
  const out = git(["log", "-1", "--format=%cs", "--", ...files]).trim();
  return out || null;
}

const dates = {};
for (const page of pages) {
  const dir = path.dirname(page);
  const own = readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => rel(path.join(dir, e.name)));
  const deps = new Set(own);
  for (const f of pageImports.get(page)) {
    if ((importCount.get(f) ?? 0) <= SHARED_LIMIT && !IGNORE.has(f)) deps.add(f);
    for (const extra of EXTRA_DEPS[f] ?? []) deps.add(extra);
  }
  const d = dateOf([...deps].filter((f) => existsSync(f)));
  if (d) dates[routeOf(page)] = d;
}

/** Exact route first, then the pattern of its parent ("/templates/*"). */
function lookup(route) {
  return dates[route] ?? dates[route.replace(/\/[^/]+$/, "/*")];
}

for (const group of translationGroups()) {
  const known = group.map(lookup).filter(Boolean);
  if (!known.length) continue;
  const newest = known.sort().at(-1);
  for (const route of group) dates[route] = [lookup(route), newest].filter(Boolean).sort().at(-1);
}

const keys = Object.keys(dates).sort((a, b) => a.localeCompare(b));
const body = keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(dates[k])},`).join("\n");
writeFileSync(
  OUT,
  `// Generated by scripts/page-dates.mjs on ${today}. Do not edit by hand: run \`node scripts/page-dates.mjs\` after changing pages.
// The date each page's content last changed, used as <lastmod> in sitemap.xml (src/app/sitemap.ts).
// Keys are routes; "/x/*" is the date for every page of a dynamic route without its own key.

export const PAGE_DATES: Record<string, string> = {
${body}
};

/** Used for a route with no entry above (should not happen; the date of the relaunch). */
export const PAGE_DATE_FALLBACK = "2026-11-28";

/** The last real change of a page, for the sitemap. */
export function pageLastModified(route: string): Date {
  const d = PAGE_DATES[route] ?? PAGE_DATES[route.replace(/\\/[^/]+$/, "/*")] ?? PAGE_DATE_FALLBACK;
  return new Date(\`\${d}T00:00:00Z\`);
}
`,
);
console.log(`Wrote ${OUT}: ${keys.length} routes, newest ${keys.map((k) => dates[k]).sort().at(-1)}, dirty files ${dirty.size}.`);
