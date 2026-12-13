import type { MetadataRoute } from "next";

/**
 * Search engines and AI assistants are explicitly welcome: ChatGPT
 * (GPTBot / OAI-SearchBot / ChatGPT-User), Perplexity, Claude, Gemini
 * (Google-Extended), Apple Intelligence, Bing/Copilot and Common Crawl.
 * Being crawlable by them is a precondition for being recommended by them.
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "meta-externalagent",
  // Added Dec 2026: more assistants and answer engines.
  "Applebot",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "YouBot",
  "cohere-ai",
  "Meta-ExternalFetcher",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_AGENTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://toolmint.tools/sitemap.xml",
  };
}
