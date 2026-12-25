import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { useOnScreen } from "./useOnScreen";

let report: (isIntersecting: boolean) => void;
const disconnect = jest.fn();

beforeEach(() => {
  disconnect.mockClear();
  window.IntersectionObserver = class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      report = (isIntersecting) => act(() => callback([{ isIntersecting }]));
    }
    observe() {}
    disconnect = disconnect;
  } as unknown as typeof IntersectionObserver;
});

function Probe() {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref}>{useOnScreen(ref) ? "drawing" : "paused"}</div>;
}

test("follows the element on and off screen", () => {
  render(<Probe />);
  expect(screen.getByText("drawing")).toBeTruthy();
  report(false);
  expect(screen.getByText("paused")).toBeTruthy();
  report(true);
  expect(screen.getByText("drawing")).toBeTruthy();
});

test("stops watching when removed", () => {
  render(<Probe />).unmount();
  expect(disconnect).toHaveBeenCalledTimes(1);
});
