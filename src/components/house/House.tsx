"use client";

import dynamic from "next/dynamic";
import { HouseLoading } from "./HouseLoading";

// ssr: false keeps three.js off the server (it needs a browser) and out of the first page load:
// the scene downloads separately once the page is showing. Next only allows this in a Client Component.
const HouseScene = dynamic(() => import("./HouseScene").then((m) => m.HouseScene), {
  ssr: false,
  loading: HouseLoading,
});

export function House() {
  return (
    // The canvas sizes itself to this box, so the box needs a real height.
    <div className="relative mt-8 min-h-[26rem] flex-1 sm:min-h-[32rem]">
      <div className="absolute inset-0">
        <HouseScene />
      </div>
    </div>
  );
}
