"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A sheet beside the house on wide screens and under it on phones, so the house stays in view.
 * It stays mounted while closed, which is what keeps a half-written message safe if it is closed by accident.
 */
export function Panel({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      // Clicks on the backdrop land on the <dialog> itself, not its children.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="mx-0 mt-auto mb-0 max-h-[75dvh] w-full max-w-none translate-y-full overflow-y-auto overscroll-contain rounded-t-2xl border-t border-border bg-background p-0 text-foreground transition-[translate,display,overlay] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] transition-discrete [--focus:var(--accent)] backdrop:bg-black/20 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:duration-200 backdrop:transition-discrete open:translate-y-0 open:duration-300 open:backdrop:opacity-100 starting:open:translate-y-full starting:open:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:backdrop:transition-none sm:my-0 sm:mr-0 sm:ml-auto sm:h-dvh sm:max-h-none sm:w-96 sm:translate-x-full sm:translate-y-0 sm:rounded-none sm:border-t-0 sm:border-l sm:open:translate-x-0 sm:starting:open:translate-x-full sm:starting:open:translate-y-0"
    >
      <div className="flex flex-col gap-6 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
        <header className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="press -mt-1.5 -mr-3 flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:text-foreground"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
