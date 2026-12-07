import { act, render } from "@testing-library/react";
import { RevealOnScroll } from "./RevealOnScroll";

// jsdom has no IntersectionObserver, so this stand-in records what it's given and lets a test report entries.
class FakeObserver {
  static last: FakeObserver;
  observed: Element[] = [];
  disconnected = false;

  constructor(
    private callback: (entries: Partial<IntersectionObserverEntry>[]) => void,
    public options: IntersectionObserverInit,
  ) {
    FakeObserver.last = this;
  }

  observe(el: Element) {
    this.observed.push(el);
  }

  disconnect() {
    this.disconnected = true;
  }

  report(target: Element, isIntersecting: boolean, top: number) {
    act(() => this.callback([{ target, isIntersecting, boundingClientRect: { top } as DOMRectReadOnly }]));
  }
}

beforeEach(() => {
  window.IntersectionObserver = FakeObserver as unknown as typeof IntersectionObserver;
});

function renderCards(count = 3) {
  const result = render(
    <ul>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} data-reveal-card>
          Card {i}
        </li>
      ))}
      <RevealOnScroll />
    </ul>,
  );
  const cards = [...result.container.querySelectorAll<HTMLElement>("[data-reveal-card]")];
  return { ...result, cards };
}

test("cards have no state until the observer reports, so they show by default", () => {
  const { cards } = renderCards();
  for (const card of cards) expect(card.dataset.reveal).toBeUndefined();
});

test("watches every card, counting one as in view once 20% of it is on screen", () => {
  const { cards } = renderCards(4);
  expect(FakeObserver.last.observed).toEqual(cards);
  expect(FakeObserver.last.options.threshold).toBe(0.2);
});

test("a card in view is shown", () => {
  const { cards } = renderCards();
  FakeObserver.last.report(cards[0], true, 120);
  expect(cards[0].dataset.reveal).toBe("shown");
});

test("a card out of view waits above or below, depending on which edge it left by", () => {
  const { cards } = renderCards();
  FakeObserver.last.report(cards[0], false, -400);
  FakeObserver.last.report(cards[1], false, 900);
  expect(cards[0].dataset.reveal).toBe("above");
  expect(cards[1].dataset.reveal).toBe("below");
});

test("a card scrolled back into view is shown again", () => {
  const { cards } = renderCards();
  FakeObserver.last.report(cards[0], false, -400);
  FakeObserver.last.report(cards[0], true, 40);
  expect(cards[0].dataset.reveal).toBe("shown");
});

test("stops watching when the section goes away", () => {
  const { unmount } = renderCards();
  unmount();
  expect(FakeObserver.last.disconnected).toBe(true);
});
