"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applySidebarState } from "@/lib/sidebar";

// The DOM attribute is the source of truth (the inline script sets it before React loads),
// so React subscribes to it instead of keeping its own copy in state.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const isOpen = () => document.documentElement.dataset.sidebar !== "closed";

function setOpen(open: boolean) {
  const root = document.documentElement;
  if (open) delete root.dataset.sidebar;
  else root.dataset.sidebar = "closed";
  try {
    localStorage.setItem("sidebar", open ? "open" : "closed");
  } catch {
    // Storage blocked: the toggle still works for this visit.
  }
  notify();
}

export function SidebarToggle() {
  const open = useSyncExternalStore(subscribe, isOpen, () => true);

  // React's dev-mode remount resets attributes on <html>; put the saved state back.
  useLayoutEffect(() => {
    applySidebarState();
    notify();
  }, []);

  return (
    <button
      type="button"
      aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
      aria-expanded={open}
      aria-controls="site-sidebar"
      onClick={() => setOpen(!open)}
      className="press hidden size-9 shrink-0 items-center justify-center rounded-lg text-muted hover:text-foreground md:flex"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16" />
      </svg>
    </button>
  );
}
