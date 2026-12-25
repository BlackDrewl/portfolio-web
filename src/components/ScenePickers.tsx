"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const PICKERS = [
  {
    param: "place",
    label: "Place",
    options: [
      { value: "", label: "Lagos" },
      { value: "here", label: "Where you are" },
    ],
  },
  {
    param: "time",
    label: "Time",
    options: [
      { value: "", label: "Live" },
      { value: "dawn", label: "Dawn" },
      { value: "day", label: "Day" },
      { value: "dusk", label: "Dusk" },
      { value: "night", label: "Night" },
    ],
  },
] as const;

/** Whose sky the house stands under, and at what time. Kept in the address, so a view can be shared. */
export function ScenePickers() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const choose = (param: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(param, value);
    else next.delete(param);
    router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
  };

  return PICKERS.map(({ param, label, options }) => (
    <label key={param} className="flex w-fit items-center gap-2 text-sm text-scene-muted">
      {label}
      <select
        value={params.get(param) ?? ""}
        onChange={(event) => choose(param, event.target.value)}
        // 16px on touch: iPhones zoom the page when a smaller field is opened.
        className="rounded-full border border-scene-muted/40 bg-transparent px-3 py-1 text-scene-fg pointer-coarse:min-h-11 pointer-coarse:text-base"
      >
        {options.map((option) => (
          // The open list is drawn by the OS on interface colours, so options can't inherit scene text.
          <option key={option.value} value={option.value} className="bg-background text-foreground">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  ));
}
