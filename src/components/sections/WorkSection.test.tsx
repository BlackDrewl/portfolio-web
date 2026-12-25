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

test("projects with a live site show its preview, and only those", () => {
  render(<WorkSection />);
  expect(projects.some((p) => p.url && p.preview)).toBe(true);
  for (const { name, url, preview } of projects) {
    const card = screen.getByRole("heading", { level: 4, name }).closest("[data-reveal-card]");
    expect(card?.querySelectorAll("img")).toHaveLength(url && preview ? 1 : 0);
  }
});
