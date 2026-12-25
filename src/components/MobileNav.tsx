"use client";

import { useRef } from "react";
import { NavLinks } from "@/components/NavLinks";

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
        className="press -ml-3 flex size-11 items-center justify-center rounded-lg text-muted hover:text-foreground md:hidden"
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
        className="m-0 h-dvh max-h-none w-72 max-w-[80vw] border-r border-border bg-background p-0 text-foreground -translate-x-full transition-[translate,display,overlay] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] transition-discrete backdrop:bg-black/40 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:duration-200 backdrop:transition-discrete open:translate-x-0 open:duration-300 open:backdrop:opacity-100 starting:open:-translate-x-full starting:open:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:backdrop:transition-none"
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
              className="press flex size-11 items-center justify-center rounded-lg text-muted hover:text-foreground"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main" className="flex flex-col gap-1">
            <NavLinks onNavigate={close} />
          </nav>
        </div>
      </dialog>
    </>
  );
}
