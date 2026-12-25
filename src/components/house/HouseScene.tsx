"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Canvas } from "@react-three/fiber";
import { api } from "@/lib/api";
import { readCoffeeReturn, withoutCoffeeReturn } from "@/lib/coffee-return";
import { CameraRig } from "./CameraRig";
import { HouseContext } from "./HouseContext";
import { HouseShell } from "./HouseShell";
import { Lighting } from "./Lighting";
import { CoffeeForm, type CoffeeOutcome } from "./panels/CoffeeForm";
import { FridgeForm } from "./panels/FridgeForm";
import { MailboxForm } from "./panels/MailboxForm";
import { Panel } from "./panels/Panel";
import { Rooms } from "./Rooms";
import { PANELS, THINGS, type PanelId, type ThingId } from "./things";
import { useBackend } from "./useBackend";
import { useOnScreen } from "./useOnScreen";
import { useWeather } from "./useWeather";
import { OFFSET, VIEWS, viewOf, type ViewId } from "./views";
import { Weather } from "./Weather";
import { WeatherCaption } from "./WeatherCaption";
import { ZOOM, zoomBy } from "./zoom";

const pill =
  "press shrink-0 rounded-full border px-3 py-1 text-sm pointer-coarse:min-h-11 pointer-coarse:px-4 hover:border-scene-accent";

export function HouseScene() {
  // Set once, from the address the visitor arrived at. This component only ever runs in the browser.
  const [coffeeReturn] = useState(() => readCoffeeReturn(window.location.search));
  const [outcome, setOutcome] = useState<CoffeeOutcome | null>(
    coffeeReturn && (coffeeReturn.kind === "check" ? "checking" : "cancelled"),
  );
  const [panel, setPanel] = useState<PanelId | null>(coffeeReturn ? "coffee" : null);
  const [viewId, setViewId] = useState<ViewId>(coffeeReturn ? "counter" : "house");
  const [letterSent, setLetterSent] = useState(false);
  const [pointed, setPointed] = useState<{ label: string; x: number; y: number } | null>(null);

  const view = viewOf(viewId);
  // A ref, not state: the camera reads it every frame, so changing it needn't re-render anything.
  const zoom = useRef<number>(view.startZoom);

  const stage = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(stage);
  const { status, coffeeOpen, notes, cups } = useBackend();
  const weather = useWeather(useSearchParams().get("place") === "here");
  const condition = weather?.condition ?? "clear";

  useEffect(() => {
    if (!coffeeReturn) return;
    window.history.replaceState(null, "", withoutCoffeeReturn(window.location.href));
    if (coffeeReturn.kind !== "check") return;
    api
      .confirmCoffee(coffeeReturn.reference)
      .then(({ paid }) => setOutcome(paid ? "paid" : "unconfirmed"))
      .catch(() => setOutcome("unconfirmed"));
  }, [coffeeReturn]);

  const open = useMemo(() => {
    const things = new Set<ThingId>(["mailbox", "monitor", "bookshelf"]);
    if (status !== "none" && status !== "gone") things.add("fridge");
    if (coffeeOpen) things.add("coffee");
    return things;
  }, [status, coffeeOpen]);

  const house = useMemo(() => {
    const go = (id: ViewId) => {
      setViewId(id);
      zoom.current = viewOf(id).startZoom;
    };
    return {
      go,
      open,
      notes,
      cups,
      letterSent,
      point: setPointed,
      select: (id: ThingId) => {
        const thing = THINGS[id];
        if (thing.panel) {
          go(thing.view);
          setPanel(id as PanelId);
        } else {
          document.querySelector(thing.href)?.scrollIntoView();
        }
      },
    };
  }, [open, notes, cups, letterSent]);

  const panels: Record<PanelId, ReactNode> = {
    mailbox: <MailboxForm status={status} onSent={() => setLetterSent(true)} />,
    fridge: <FridgeForm status={status} notes={notes} />,
    coffee: <CoffeeForm status={status} cups={cups} outcome={outcome} />,
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <div ref={stage} className="relative min-h-0 flex-1">
        <div className="absolute inset-0">
          {/* Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
              touch-pan-y leaves vertical swipes to the browser so phones still scroll past; sideways ones turn the house. */}
          <Canvas
            aria-hidden
            dpr={[1, 2]}
            // Drawing 60 times a second while someone reads the page below only drains their battery.
            frameloop={onScreen ? "always" : "never"}
            camera={{ fov: 35 }}
            className={`touch-pan-y active:cursor-grabbing ${pointed ? "cursor-pointer" : "cursor-grab"}`}
          >
            <CameraRig view={view} zoom={zoom} />
            <HouseContext value={house}>
              <group position={OFFSET}>
                {/* Inside the group: the room lights are placed in house coordinates. */}
                <Lighting condition={condition} waking={status === "waking"} />
                <Weather condition={condition} />
                <HouseShell />
                <Rooms />
              </group>
            </HouseContext>
          </Canvas>
        </div>

        {pointed && (
          <p
            aria-hidden
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+0.75rem)] rounded-full bg-scene-fg px-3 py-1 text-sm whitespace-nowrap text-sky-a"
            style={{ left: pointed.x, top: pointed.y }}
          >
            {pointed.label}
          </p>
        )}

        <WeatherCaption weather={weather} />

        {/* Over the scene, not above the buttons, so the house doesn't change size when it goes. */}
        <p role="status" className="pointer-events-none absolute bottom-2 left-0 max-w-[calc(100%-4rem)] rounded-xl bg-sky-a/80 px-3 py-1.5 text-sm text-scene-fg backdrop-blur-sm empty:hidden">
          {status === "waking" && "The house is waking up. The fridge and mailbox will be ready in a moment."}
        </p>

        <div className="absolute right-2 bottom-2 flex flex-col gap-1">
          {(
            [
              ["Zoom in", "+", 1 / ZOOM.step],
              ["Zoom out", "−", ZOOM.step],
            ] as const
          ).map(([label, sign, factor]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => zoomBy(zoom, factor)}
              className="press size-9 rounded-full border border-scene-muted/40 bg-sky-a/70 font-mono text-lg text-scene-fg backdrop-blur-sm hover:border-scene-accent pointer-coarse:size-11"
            >
              {sign}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Things to do in the house" className="flex flex-wrap gap-2">
        {PANELS.filter((id) => open.has(id)).map((id) => (
          <button
            key={id}
            type="button"
            aria-haspopup="dialog"
            onClick={() => house.select(id)}
            className={`${pill} border-scene-fg bg-scene-fg text-sky-a`}
          >
            {THINGS[id].label}
          </button>
        ))}
      </div>

      {/* One row that scrolls sideways on phones, so the buttons don't take the house's height. */}
      <nav
        aria-label="Go to a part of the house"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === viewId}
            onClick={() => house.go(id)}
            className={`${pill} border-scene-muted/40 text-scene-fg aria-pressed:border-scene-accent aria-pressed:bg-scene-accent aria-pressed:text-sky-a`}
          >
            {label}
          </button>
        ))}
      </nav>

      {PANELS.map((id) => (
        <Panel key={id} title={THINGS[id].label} open={panel === id} onClose={() => setPanel(null)}>
          {panels[id]}
        </Panel>
      ))}
    </div>
  );
}
