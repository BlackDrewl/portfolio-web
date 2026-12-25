import { caseStudies } from "./case-studies";
import { projects } from "./projects";

it("has a project card for every case study", () => {
  const slugs = projects.map(({ slug }) => slug);
  for (const { slug } of caseStudies) expect(slugs).toContain(slug);
});

it("never writes up the bank's work", () => {
  expect(caseStudies.map(({ slug }) => slug)).not.toContain("accion");
});
