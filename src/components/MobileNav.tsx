"use client";

import { Suspense, useRef } from "react";
import { NavLinks, NavLinksFallback } from "@/components/NavLinks";

// showModal() gives focus trapping, Esc to close and an inert page behind it for free.
export function MobileNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-ml-2 flex size-9 items-center justify-center rounded-lg text-muted hover:text-foreground md:hidden"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        // Clicks on the backdrop land on the <dialog> itself, not its children.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-72 max-w-[80vw] border-r border-border bg-background p-0 text-foreground transition-transform duration-200 backdrop:bg-black/40 starting:open:-translate-x-full motion-reduce:transition-none"
      >
        <div className="flex h-full flex-col gap-8 px-4 py-6">
          <div className="flex items-center justify-between">
            <span className="px-3 font-mono text-sm font-medium tracking-tight">
              dahunsi<span className="text-accent">.</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex size-9 items-center justify-center rounded-lg text-muted hover:text-foreground"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main" className="flex flex-col gap-1">
            <Suspense fallback={<NavLinksFallback />}>
              <NavLinks onNavigate={close} />
            </Suspense>
          </nav>
        </div>
      </dialog>
    </>
  );
}
