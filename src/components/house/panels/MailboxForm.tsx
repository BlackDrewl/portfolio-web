"use client";

import { api } from "@/lib/api";
import type { BackendStatus } from "../useBackend";
import { BotTrap, EmailInstead, Field, LongField, Problem, SubmitButton, text, useSubmit } from "./form";

export function MailboxForm({ status, onSent }: { status: BackendStatus; onSent: () => void }) {
  const { state, onSubmit, reset } = useSubmit(async (fields) => {
    await api.sendMessage({
      name: text(fields, "name"),
      email: text(fields, "email"),
      body: text(fields, "body"),
      website: text(fields, "website"),
    });
    onSent();
  });

  if (status === "none" || status === "gone") {
    return (
      <p className="text-pretty text-muted">
        The mailbox is closed right now, but email always reaches me: <EmailInstead />
      </p>
    );
  }
  if (state.kind === "done") {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <p className="text-pretty">Your letter is in the mailbox. I&apos;ll reply to the email address you gave.</p>
        <button type="button" onClick={reset} className="press min-h-11 font-medium text-accent underline underline-offset-4">
          Write another
        </button>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4">
      <p className="text-pretty text-muted">About a role, a project, or just the house.</p>
      <Field label="Your name" name="name" autoComplete="name" maxLength={80} required />
      <Field label="Your email" name="email" type="email" autoComplete="email" maxLength={254} required />
      <LongField label="Your message" name="body" rows={6} maxLength={4000} required />
      <BotTrap />
      {state.kind === "failed" && (
        <Problem>
          {state.reason} You can also email me: <EmailInstead />
        </Problem>
      )}
      <SubmitButton busy={state.kind === "busy"} waking={status !== "awake"}>
        Post it
      </SubmitButton>
    </form>
  );
}
