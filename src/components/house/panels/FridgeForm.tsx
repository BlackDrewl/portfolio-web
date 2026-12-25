"use client";

import { api, type FridgeNote } from "@/lib/api";
import type { BackendStatus } from "../useBackend";
import { BotTrap, Field, Problem, SubmitButton, text, useSubmit } from "./form";

export function FridgeForm({ status, notes }: { status: BackendStatus; notes: FridgeNote[] }) {
  const { state, onSubmit } = useSubmit((fields) =>
    api.leaveNote({ name: text(fields, "name"), place: text(fields, "place"), website: text(fields, "website") }),
  );

  return (
    <>
      {state.kind === "done" ? (
        <p role="status" className="text-pretty">
          Thank you. I read every note first, so yours goes up once I&apos;ve seen it.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="relative flex flex-col gap-4">
          <p className="text-pretty text-muted">Everyone who visits can see the fridge, so a nickname is fine.</p>
          <Field label="Your name" name="name" autoComplete="nickname" maxLength={40} required />
          <Field label="Where you're visiting from (optional)" name="place" maxLength={40} placeholder="Ibadan" />
          <BotTrap />
          {state.kind === "failed" && <Problem>{state.reason}</Problem>}
          <SubmitButton busy={state.kind === "busy"} waking={status !== "awake"}>
            Stick it on the fridge
          </SubmitButton>
        </form>
      )}

      {notes.length > 0 && (
        <section aria-label="Already on the fridge" className="flex flex-col gap-3">
          <h3 className="font-semibold">Already on the fridge</h3>
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {notes.map(({ id, name, place }) => (
              <li key={id} className="py-2.5 break-words">
                {name}
                {place && <span className="text-muted"> · {place}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
