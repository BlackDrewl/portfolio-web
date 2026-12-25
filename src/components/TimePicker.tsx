"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const options = [
  { value: "", label: "Live" },
  { value: "dawn", label: "Dawn" },
  { value: "day", label: "Day" },
  { value: "dusk", label: "Dusk" },
  { value: "night", label: "Night" },
] as const;

export function TimePicker() {
  const router = useRouter();
  const pathname = usePathname();
  const current = useSearchParams().get("time") ?? "";

  return (
    <label className="flex w-fit items-center gap-2 font-mono text-sm text-scene-muted">
      Time
      <select
        // 16px on touch: iPhones zoom the page when a smaller field is opened.
        value={current}
        onChange={(e) => {
          const time = e.target.value;
          router.replace(time ? `${pathname}?time=${time}` : pathname, { scroll: false });
        }}
        className="rounded-full border border-scene-muted/40 bg-transparent px-3 py-1 text-scene-fg pointer-coarse:min-h-11 pointer-coarse:text-base"
      >
        {options.map(({ value, label }) => (
          // The open list is drawn by the OS on interface colours, so options can't inherit scene text.
          <option key={value} value={value} className="bg-background text-foreground">
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
