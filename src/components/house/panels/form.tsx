"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { EMAIL } from "@/content/contact";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "done" } | { kind: "failed"; reason: string };

/** Sends a form and keeps what was typed if it fails. (React's own form actions would clear the fields.) */
export function useSubmit(send: (fields: FormData) => Promise<unknown>) {
  const [state, setState] = useState<State>({ kind: "idle" });

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state.kind === "busy") return;
    const fields = new FormData(event.currentTarget);
    setState({ kind: "busy" });
    try {
      await send(fields);
      setState({ kind: "done" });
    } catch (error) {
      setState({ kind: "failed", reason: error instanceof Error ? error.message : "Please try again." });
    }
  };

  return { state, onSubmit, reset: () => setState({ kind: "idle" }) };
}

export const text = (fields: FormData, name: string) => String(fields.get(name) ?? "");

const box =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-base text-foreground placeholder:text-muted hover:border-muted";

export function Field({ label, hint, ...input }: { label: string; hint?: string } & ComponentProps<"input">) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      <input {...input} className={box} />
      {hint && <span className="font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function LongField({ label, ...input }: { label: string } & ComponentProps<"textarea">) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      <textarea {...input} className={`${box} resize-y`} />
    </label>
  );
}

/** Off screen for people, but bots fill in every field they find, which gives them away. */
export function BotTrap() {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ busy, waking, children }: { busy: boolean; waking: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="submit"
        aria-disabled={busy}
        className="press min-h-11 rounded-full bg-accent px-5 font-medium text-background hover:opacity-90 aria-disabled:opacity-60"
      >
        {busy ? "Sending…" : children}
      </button>
      <p role="status" className="text-sm text-muted empty:hidden">
        {busy && waking && "The house is still waking up. This can take up to a minute, so please keep this open."}
      </p>
    </div>
  );
}

export function Problem({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm">
      {children}
    </p>
  );
}

export function EmailInstead() {
  return (
    <a href={`mailto:${EMAIL}`} className="font-medium text-accent underline underline-offset-4">
      {EMAIL}
    </a>
  );
}
