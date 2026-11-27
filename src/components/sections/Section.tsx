import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
};

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      // scroll-mt clears the sticky phone bar (h-12) when jumping to #id
      className="flex scroll-mt-12 flex-col gap-10 border-t border-border px-4 py-16 sm:px-6 md:scroll-mt-0"
    >
      <header className="flex max-w-2xl flex-col gap-3">
        <h2 id={`${id}-title`} className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="text-lg text-balance text-muted">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
