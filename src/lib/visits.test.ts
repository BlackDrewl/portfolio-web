import { skipOwnVisits } from "./visits";

const view = { type: "pageview", url: "https://example.com/" } as const;

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});
afterEach(() => jest.restoreAllMocks());

test("ordinary visits are sent unchanged", () => {
  expect(skipOwnVisits(view)).toEqual(view);
});

test("a visit with ?me is dropped, and so is every later one from that browser", () => {
  window.history.replaceState(null, "", "/?me");
  expect(skipOwnVisits(view)).toBeNull();
  window.history.replaceState(null, "", "/");
  expect(skipOwnVisits(view)).toBeNull();
});

test("other parameters don't mark the browser", () => {
  window.history.replaceState(null, "", "/?time=night&menu=1");
  expect(skipOwnVisits(view)).toEqual(view);
});

test("with storage blocked, only ?me visits are dropped", () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  expect(skipOwnVisits(view)).toEqual(view);
  window.history.replaceState(null, "", "/?me");
  expect(skipOwnVisits(view)).toBeNull();
});

test("payment references are never sent", () => {
  const event = { ...view, url: "https://example.com/?coffee=1&tx_ref=coffee-1&transaction_id=2" };
  expect(skipOwnVisits(event)).toEqual(view);
});
