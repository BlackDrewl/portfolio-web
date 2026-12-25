"use client";

import { Analytics } from "@vercel/analytics/next";
import { skipOwnVisits } from "@/lib/visits";

// A Client Component because the layout runs on the server, which can't pass a function to the browser.
export function VisitAnalytics() {
  return <Analytics beforeSend={skipOwnVisits} />;
}
