"use client";

import { useEffect } from "react";

// How much of a card must be on screen to count as in view.
const THRESHOLD = 0.2;

/**
 * Marks each [data-reveal-card] as shown, above or below the screen, and CSS slides it between them.
 * Until this runs (or without JavaScript) the cards have no state, so they simply show.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          (target as HTMLElement).dataset.reveal = isIntersecting
            ? "shown"
            : boundingClientRect.top < 0
              ? "above"
              : "below";
        }
      },
      { threshold: THRESHOLD },
    );
    document.querySelectorAll("[data-reveal-card]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return null;
}
