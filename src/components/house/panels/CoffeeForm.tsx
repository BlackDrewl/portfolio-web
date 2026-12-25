"use client";

import { useState } from "react";
import { api, type Cup } from "@/lib/api";
import type { BackendStatus } from "../useBackend";
import { Field, Problem, SubmitButton, text, useSubmit } from "./form";

const AMOUNTS = [1000, 2500, 5000];
// The API checks these limits again; here they only save a wasted trip.
const LIMITS = { min: 200, max: 200_000 };
const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

export type CoffeeOutcome = "checking" | "paid" | "unconfirmed" | "cancelled";

const OUTCOMES: Record<CoffeeOutcome, string> = {
  checking: "Checking your payment…",
  paid: "Your coffee arrived. Thank you! If you left a name, it goes on a cup once I've seen it.",
  unconfirmed:
    "I couldn't confirm the payment yet. If you were charged, there's nothing more to do: it is counted as soon as Flutterwave reports it.",
  cancelled: "No coffee this time, and nothing was charged. Thanks for stopping by.",
};

export function CoffeeForm({
  status,
  cups,
  outcome,
}: {
  status: BackendStatus;
  cups: Cup[];
  outcome: CoffeeOutcome | null;
}) {
  const [custom, setCustom] = useState(false);
  const { state, onSubmit } = useSubmit(async (fields) => {
    const { url } = await api.orderCoffee({
      amount: Number(custom ? text(fields, "custom") : text(fields, "amount")),
      name: text(fields, "name"),
      email: text(fields, "email"),
    });
    window.location.assign(url);
  });

  return (
    <>
      {outcome && (
        <p role="status" className="rounded-lg border border-border bg-surface px-3 py-2.5 text-pretty">
          {OUTCOMES[outcome]}
        </p>
      )}

      {outcome !== "checking" && outcome !== "paid" && (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <p className="text-pretty text-muted">
            If something here helped you, or just made you smile. You pay on Flutterwave&apos;s own page.
          </p>
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-sm font-medium">How much?</legend>
            <div className="grid grid-cols-2 gap-2">
              {[...AMOUNTS, "custom" as const].map((amount) => (
                <label
                  key={amount}
                  className="press flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-3 text-base hover:border-muted has-checked:border-accent has-checked:bg-accent has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
                >
                  <input
                    type="radio"
                    name="amount"
                    value={amount}
                    defaultChecked={amount === AMOUNTS[0]}
                    onChange={() => setCustom(amount === "custom")}
                    className="sr-only"
                  />
                  {amount === "custom" ? "Another amount" : naira.format(amount)}
                </label>
              ))}
            </div>
          </fieldset>
          {custom && (
            <Field
              label="Amount in naira"
              name="custom"
              type="number"
              inputMode="numeric"
              step={1}
              {...LIMITS}
              required
              hint={`From ${naira.format(LIMITS.min)} to ${naira.format(LIMITS.max)}`}
            />
          )}
          <Field label="Name for the cup (optional)" name="name" autoComplete="nickname" maxLength={40} />
          <Field
            label="Your email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            hint="For Flutterwave's receipt. I don't keep it."
          />
          {state.kind === "failed" && <Problem>{state.reason}</Problem>}
          {/* Stays busy after success too: the browser is on its way to the checkout. */}
          <SubmitButton busy={state.kind === "busy" || state.kind === "done"} waking={status !== "awake"}>
            Go to checkout
          </SubmitButton>
        </form>
      )}

      {cups.length > 0 && (
        <section aria-label="On the tray" className="flex flex-col gap-3">
          <h3 className="font-semibold">On the tray</h3>
          <ul className="flex flex-wrap gap-2">
            {cups.map(({ id, name }) => (
              <li key={id} className="max-w-full rounded-full border border-border px-3 py-1 text-sm break-words">
                {name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
