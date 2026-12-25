import { skipOwnVisits } from "./visits";

const view = { type: "pageview", url: "https://example.com/" } as const;

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});
afterEach(() => jest.restoreAllMocks());

test("ordinary visits are sent unchanged", () => {
  expect(skipOwnVisits(view)).toBe(view);
});

test("a visit with ?me is dropped, and so is every later one from that browser", () => {
  window.history.replaceState(null, "", "/?me");
  expect(skipOwnVisits(view)).toBeNull();
  window.history.replaceState(null, "", "/");
  expect(skipOwnVisits(view)).toBeNull();
});

test("other parameters don't mark the browser", () => {
  window.history.replaceState(null, "", "/?time=night&menu=1");
  expect(skipOwnVisits(view)).toBe(view);
});

test("with storage blocked, only ?me visits are dropped", () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  expect(skipOwnVisits(view)).toBe(view);
  window.history.replaceState(null, "", "/?me");
  expect(skipOwnVisits(view)).toBeNull();
});
