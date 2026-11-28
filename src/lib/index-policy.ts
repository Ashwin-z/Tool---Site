/**
 * Index policy — Nov 2026 repositioning.
 *
 * ToolMint is now a business-documents site (invoices, quotes, receipts) with
 * supporting PDF and business-calculator tools. Search engines judge a site
 * as a whole, and Search Console showed 105 pages "Crawled – currently not
 * indexed": Google had already decided most of the long tail wasn't worth
 * indexing. Off-topic pages dilute what the site is about.
 *
 * Pages listed here stay live and usable (nothing is deleted, no links break),
 * but they are served with `X-Robots-Tag: noindex, follow` by middleware and
 * left out of the sitemap. To bring a page back, delete it from these sets.
 */

/** Tools unrelated to freelancers / small-business paperwork. */
export const NOINDEX_TOOL_SLUGS = new Set<string>([
  "tic-tac-toe",
  "rock-paper-scissors",
  "stopwatch",
  "random-name-picker",
  "random-number-generator",
  "wifi-speed-checker",
  "youtube-thumbnail-downloader",
  "text-reverser",
  "calorie-calculator",
  "bmi-calculator",
  "gpa-calculator",
  "age-calculator",
  "scientific-calculator",
  "length-converter",
  "weight-converter",
  "temperature-converter",
  "python-code-editor",
  "code-snippet",
]);

/**
 * Blog posts kept in the index: PDF workflows a small business actually
 * does with its documents, plus the business-calculation guides.
 * Everything else is noindexed.
 */
const KEEP_BLOG_CATEGORIES = new Set<string>(["PDF Tools", "Invoicing"]);
const KEEP_BLOG_SLUGS = new Set<string>([
  "how-to-write-number-in-words-for-cheque",
  "how-to-remove-gst-from-price-calculator",
  "break-even-analysis-for-small-business-india",
]);
/** PDF posts that are off-topic even within PDF Tools. */
const DROP_PDF_POSTS = new Set<string>([
  "how-to-compress-pdf-for-google-classroom",
  "how-to-convert-pdf-to-jpg-on-iphone",
  "how-to-merge-pdf-on-chromebook",
  "what-is-pdf-a-format",
  "how-to-convert-powerpoint-to-pdf",
  "how-to-convert-excel-to-pdf",
  "how-to-convert-word-document-to-pdf",
]);

export function isBlogPostIndexable(post: { slug: string; category: string }): boolean {
  if (KEEP_BLOG_SLUGS.has(post.slug)) return true;
  if (DROP_PDF_POSTS.has(post.slug)) return false;
  return KEEP_BLOG_CATEGORIES.has(post.category);
}
