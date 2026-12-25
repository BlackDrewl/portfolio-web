import type { BeforeSend } from "@vercel/analytics/next";
import { withoutCoffeeReturn } from "@/lib/coffee-return";

const KEY = "skip-analytics";

/**
 * Runs before each page view is sent; returning null drops it.
 * Opening the site once with ?me marks that browser, and its visits stop counting from then on.
 * Payment references are taken out of the address before it is sent.
 */
export const skipOwnVisits: BeforeSend = (event) => {
  const isMe = new URLSearchParams(window.location.search).has("me");
  try {
    if (isMe) localStorage.setItem(KEY, "1");
    if (localStorage.getItem(KEY)) return null;
  } catch {
    // Storage blocked: nothing can be remembered, so only visits with ?me in the address are skipped.
  }
  return isMe ? null : { ...event, url: withoutCoffeeReturn(event.url) };
};
