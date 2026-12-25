// What Flutterwave adds to the address when it sends a visitor back.
const PARAMS = ["coffee", "status", "tx_ref", "transaction_id"];

export type CoffeeReturn = { kind: "cancelled" } | { kind: "check"; reference: string };

/** Reads a visitor's return from the checkout. The address only says which order to check, never that it was paid. */
export function readCoffeeReturn(search: string): CoffeeReturn | null {
  const params = new URLSearchParams(search);
  if (!params.has("coffee")) return null;
  const reference = params.get("tx_ref") ?? "";
  if (params.get("status") === "cancelled" || !/^coffee-[0-9a-f-]{36}$/.test(reference)) return { kind: "cancelled" };
  return { kind: "check", reference };
}

/** The same address without the payment details, so they don't stay in the address bar, history or analytics. */
export function withoutCoffeeReturn(address: string): string {
  const url = new URL(address);
  if (!url.searchParams.has("coffee")) return address;
  for (const param of PARAMS) url.searchParams.delete(param);
  return url.href;
}
