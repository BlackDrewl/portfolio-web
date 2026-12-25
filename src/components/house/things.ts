import type { ViewId } from "./views";

/**
 * The things in the house that do something. Those with a `panel` open one; the others go to a section of the page.
 */
export const THINGS = {
  mailbox: { label: "Write to me", view: "mailbox", panel: true },
  fridge: { label: "Leave your name on the fridge", view: "fridge", panel: true },
  coffee: { label: "Buy me a coffee", view: "counter", panel: true },
  monitor: { label: "See my work", view: "study", panel: false, href: "#work" },
  bookshelf: { label: "Read about me", view: "study", panel: false, href: "#about" },
} as const satisfies Record<string, { label: string; view: ViewId; panel: boolean; href?: string }>;

export type ThingId = keyof typeof THINGS;
export type PanelId = "mailbox" | "fridge" | "coffee";
export const PANELS: readonly PanelId[] = ["mailbox", "fridge", "coffee"];
