import { render, screen } from "@testing-library/react";
import { projects } from "@/content/projects";
import { WorkSection } from "./WorkSection";

beforeEach(() => {
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

test("every project gets a card that slides", () => {
  const { container } = render(<WorkSection />);
  const cards = container.querySelectorAll("[data-reveal-card]");
  expect(cards).toHaveLength(projects.length);
  for (const { name } of projects) {
    expect(screen.getByRole("heading", { level: 4, name })).toBeTruthy();
  }
});
