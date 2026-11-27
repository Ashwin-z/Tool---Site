/**
 * Advertising configuration. Everything is driven by environment variables so
 * ads can be switched on (after AdSense approval) without a code change.
 *
 *   NEXT_PUBLIC_ADSENSE_CLIENT   ca-pub-XXXXXXXXXXXXXXXX (or "off")
 *   NEXT_PUBLIC_AD_SLOT_DOC      numeric slot id for the unit under each generator
 *   NEXT_PUBLIC_AD_SLOT_CONTENT  numeric slot id for in-content units (templates)
 *
 * Ad units render only once their slot ids are set. public/ads.txt must list
 * the same publisher id.
 */
/**
 * Defaults to the publisher id already published in public/ads.txt, so the
 * AdSense script and verification tag are present for the approval review.
 * Set NEXT_PUBLIC_ADSENSE_CLIENT="off" to disable all ad code.
 */
const RAW_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "ca-pub-6047516956320980";
export const ADSENSE_CLIENT = RAW_CLIENT === "off" ? "" : RAW_CLIENT;

export const adsEnabled = /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT);

export const AD_SLOTS = {
  "doc-below-tool": process.env.NEXT_PUBLIC_AD_SLOT_DOC ?? "",
  "content": process.env.NEXT_PUBLIC_AD_SLOT_CONTENT ?? "",
} as const;
