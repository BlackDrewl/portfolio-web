"use client";

import dynamic from "next/dynamic";

// ssr: false keeps three.js off the server (it needs a browser) and out of the first page load:
// the scene downloads separately once the page is showing. Next only allows this in a Client Component.
const HouseScene = dynamic(() => import("./HouseScene").then((m) => m.HouseScene), {
  ssr: false,
  loading: () => null,
});

export function House() {
  return (
    // The canvas sizes itself to this box, so the box needs a real height.
    <div aria-hidden className="relative mt-8 min-h-72 flex-1">
      <div className="absolute inset-0">
        <HouseScene />
      </div>
    </div>
  );
}
