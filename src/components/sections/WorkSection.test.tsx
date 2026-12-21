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
  const { container } = render(<WorkSection />);
  const shown = [...container.querySelectorAll("img")].map((img) => decodeURIComponent(img.getAttribute("src") ?? ""));
  const expected = projects.filter((p) => p.url && p.preview).map((p) => p.preview as string);
  expect(expected.length).toBeGreaterThan(0);
  for (const preview of expected) expect(shown.some((src) => src.includes(preview))).toBe(true);
  expect(shown).toHaveLength(expected.length);
});
