import { readCoffeeReturn, withoutCoffeeReturn } from "./coffee-return";

const reference = "coffee-6f1c1f0e-2f64-4c1c-9a55-0d6f0c1b2a3d";

it("ignores ordinary visits", () => {
  expect(readCoffeeReturn("?time=dusk")).toBeNull();
});

it("asks for the order to be checked, even when the address claims it was successful", () => {
  expect(readCoffeeReturn(`?coffee=1&status=successful&tx_ref=${reference}&transaction_id=9`)).toEqual({
    kind: "check",
    reference,
  });
});

it.each([`?coffee=1&status=cancelled&tx_ref=${reference}`, "?coffee=1", "?coffee=1&tx_ref=../wake"])(
  "treats %s as no payment",
  (search) => expect(readCoffeeReturn(search)).toEqual({ kind: "cancelled" }),
);

it("cleans the address but keeps the visitor's other choices", () => {
  const address = `https://example.com/?time=dusk&coffee=1&status=successful&tx_ref=${reference}&transaction_id=9#home`;
  expect(withoutCoffeeReturn(address)).toBe("https://example.com/?time=dusk#home");
  expect(withoutCoffeeReturn("https://example.com/?status=x")).toBe("https://example.com/?status=x");
});
