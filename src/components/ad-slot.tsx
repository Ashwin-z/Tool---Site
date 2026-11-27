"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, AD_SLOTS, adsEnabled } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * A single responsive AdSense unit. Renders nothing until
 * NEXT_PUBLIC_ADSENSE_CLIENT and the slot id are set, so pages never show an
 * empty box while the site is waiting for AdSense approval.
 */
export default function AdSlot({ slotKey, className = "" }: { slotKey: keyof typeof AD_SLOTS; className?: string }) {
  const slot = AD_SLOTS[slotKey];
  const pushed = useRef(false);

  useEffect(() => {
    if (!adsEnabled || !slot || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers throw here — that's fine */
    }
  }, [slot]);

  if (!adsEnabled || !slot) return null;

  return (
    <div className={className} aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
