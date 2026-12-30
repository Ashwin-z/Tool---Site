import { readdir } from "node:fs/promises";
import path from "node:path";

import type { MetadataRoute } from "next";
import { unavailableToolSlugs } from "@/lib/tool-availability";
import { blogPosts } from "@/lib/blog-posts";
import { NOINDEX_TOOL_SLUGS, isBlogPostIndexable } from "@/lib/index-policy";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";
import { TEMPLATE_PAGES } from "@/lib/template-pages";
import { DOC_SLUGS } from "@/lib/business-docs";
import { TRANSLATED_PATHS, languageAlternates } from "@/lib/i18n";
import { pageLastModified } from "@/lib/page-dates";

const BASE_URL = "https://toolmint.tools";

const STATIC_ROUTES = [
  "",
  "/tools",
  "/privacy",
  "/terms",
  "/cookie-policy",
  "/contact",
  "/about",
  "/site-map",
  "/disclaimer",
  "/invoice-templates",
  "/custom-tools",
];

/**
 * Slugs whose page.tsx is only a `redirect()` stub. They 307 rather than 200,
 * so listing them tells Google to crawl URLs that immediately bounce.
 * `jpg-to-pdf` was in the sitemap and redirecting to `image-to-pdf`.
 */
const REDIRECT_STUBS = new Set<string>(["jpg-to-pdf"]);

const EXCLUDE_TOOLS = new Set<string>([...unavailableToolSlugs, ...REDIRECT_STUBS, ...NOINDEX_TOOL_SLUGS]);

const CATEGORY_PAGES = new Set([
  "business-documents",
  "pdf-tools",
  "image-tools",
  "text-tools",
  "calculators",
  "developer-tools",
  "seo-tools",
  "converters",
]);

async function getToolRoutes(): Promise<string[]> {
  const toolsDir = path.join(process.cwd(), "src", "app", "tools");
  const entries = await readdir(toolsDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => !name.startsWith("[") && !name.startsWith("("))
    .filter((name) => !EXCLUDE_TOOLS.has(name))
    .map((name) => `/tools/${name}`)
    .sort((a, b) => a.localeCompare(b));
}

/** hreflang alternates for a path, or nothing when it has no translation. */
function alternatesFor(route: string): Pick<MetadataRoute.Sitemap[number], "alternates"> {
  const languages = languageAlternates(route, BASE_URL);
  return languages ? { alternates: { languages } } : {};
}

/** The blog index changes when a listed post is published or updated. */
function newestPostDate(): Date {
  const newest = blogPosts
    .filter(isBlogPostIndexable)
    .map((post) => post.updatedAt ?? post.publishedAt)
    .sort()
    .at(-1);
  return new Date(newest ?? "2026-11-28");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [...new Set([...STATIC_ROUTES, ...(await getToolRoutes())])];

  // <lastmod> is the date the page's content last changed (src/lib/page-dates.ts,
  // written by scripts/page-dates.mjs from git history). It used to be the build
  // time, so every deploy told Google that all pages were new, and Google ignores
  // lastmod that is not accurate. Before that it was a fixed 2026-05-15 forever.
  // Run `node scripts/page-dates.mjs` after changing pages.

  const toolEntries: MetadataRoute.Sitemap = routes.map((route) => {
    const isHome = route === "";
    const isToolsIndex = route === "/tools";
    const isCategory = CATEGORY_PAGES.has(route.replace("/tools/", ""));
    const isDocTool = DOC_SLUGS.includes(route.replace("/tools/", ""));

    return {
      url: `${BASE_URL}${route}`,
      lastModified: pageLastModified(route),
      changeFrequency: (isHome || isToolsIndex
        ? "weekly"
        : "monthly") as MetadataRoute.Sitemap[number]["changeFrequency"],
      // Category hubs outrank individual tools: they are the crawl entry
      // points for a whole section. Previously they were 0.85 vs 0.9.
      priority: isHome
        ? 1
        : isToolsIndex || isCategory || isDocTool || route === "/invoice-templates"
          ? 0.9
          : 0.7,
      ...alternatesFor(route),
    };
  });

  const blogIndexEntry: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/blog`,
      lastModified: newestPostDate(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const templateEntries: MetadataRoute.Sitemap = INVOICE_TEMPLATES.map((t) => ({
    url: `${BASE_URL}/invoice-templates/${t.slug}`,
    lastModified: pageLastModified(`/invoice-templates/${t.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
    ...alternatesFor(`/invoice-templates/${t.slug}`),
  }));

  const templateFileEntries: MetadataRoute.Sitemap = TEMPLATE_PAGES.map((p) => ({
    url: `${BASE_URL}/templates/${p.slug}`,
    lastModified: pageLastModified(`/templates/${p.slug}`),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.filter(isBlogPostIndexable).map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const translatedEntries: MetadataRoute.Sitemap = TRANSLATED_PATHS.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: pageLastModified(route),
    changeFrequency: "monthly",
    priority: 0.9,
    ...alternatesFor(route),
  }));

  return [...toolEntries, ...translatedEntries, ...templateFileEntries, ...templateEntries, ...blogIndexEntry, ...blogPostEntries];
}