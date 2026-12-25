export type FridgeNote = { id: string; name: string; place: string | null };
export type Cup = { id: string; name: string };

/** Where the NestJS API lives. Unset means it isn't running anywhere yet, and the house works without it. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

const FALLBACK = "That didn't go through. Please try again in a moment.";
// Render's free plan sleeps when idle and takes up to about a minute to start again.
const PATIENCE = 90_000;

async function call<T>(path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...(body !== undefined && {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
      signal: AbortSignal.timeout(PATIENCE),
    });
  } catch {
    throw new Error(FALLBACK);
  }
  const result = await response.json().catch(() => null);
  if (response.ok) return result as T;
  if (response.status === 400) throw new Error("Something in the form doesn't look right. Please check it.");
  // The API words its own refusals (too many tries, coffee closed) for visitors to read.
  throw new Error(typeof result?.message === "string" && response.status !== 500 ? result.message : FALLBACK);
}

export const api = {
  wake: () => call<{ coffee: boolean }>("/wake"),
  notes: () => call<FridgeNote[]>("/notes"),
  cups: () => call<Cup[]>("/coffees"),
  sendMessage: (message: { name: string; email: string; body: string; website: string }) => call("/messages", message),
  leaveNote: (note: { name: string; place: string; website: string }) => call("/notes", note),
  orderCoffee: (coffee: { amount: number; name: string; email: string }) => call<{ url: string }>("/coffees", coffee),
  confirmCoffee: (reference: string) => call<{ paid: boolean }>("/coffees/confirm", { reference }),
};
