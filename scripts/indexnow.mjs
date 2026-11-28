#!/usr/bin/env node
/**
 * Ping IndexNow with every URL in the live sitemap.
 * IndexNow feeds Bing (and through it ChatGPT search and Copilot), Yandex,
 * Seznam and Naver, so new and changed pages are picked up in hours, not weeks.
 *
 * Usage (on the server, after a deploy):  node scripts/indexnow.mjs
 * The key file public/<KEY>.txt must be live at https://toolmint.tools/<KEY>.txt
 */
const HOST = "toolmint.tools";
const KEY = "a8993ea61c192fe34c2abff8b93d497c";

const res = await fetch(`https://${HOST}/sitemap.xml`);
if (!res.ok) throw new Error(`sitemap: HTTP ${res.status}`);
const xml = await res.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) throw new Error("sitemap had no URLs");

const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: submitted ${urls.length} URLs -> HTTP ${r.status} (200/202 = accepted)`);
