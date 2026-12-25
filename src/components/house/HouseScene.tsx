"use client";

import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CameraRig } from "./CameraRig";
import { HouseShell } from "./HouseShell";
import { Lighting } from "./Lighting";
import { Rooms } from "./Rooms";
import { useOnScreen } from "./useOnScreen";
import { OFFSET, VIEWS, type ViewId } from "./views";
import { ZOOM, zoomBy } from "./zoom";

export function HouseScene() {
  const [viewId, setViewId] = useState<ViewId>("house");
  const view = VIEWS.find(({ id }) => id === viewId) ?? VIEWS[0];
  // A ref, not state: the camera reads it every frame, so changing it needn't re-render anything.
  const zoom = useRef<number>(view.startZoom);

  const stage = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(stage);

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
            className="cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <CameraRig view={view} zoom={zoom} />
            <group position={OFFSET}>
              {/* Inside the group: the room lights are placed in house coordinates. */}
              <Lighting />
              <HouseShell />
              <Rooms />
            </group>
          </Canvas>
        </div>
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

      <nav aria-label="Go to a part of the house" className="flex flex-wrap gap-2">
        {VIEWS.map(({ id, label, startZoom }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === viewId}
            onClick={() => {
              setViewId(id);
              zoom.current = startZoom;
            }}
            className="press rounded-full border border-scene-muted/40 px-3 py-1 text-sm text-scene-fg pointer-coarse:min-h-11 pointer-coarse:px-4 hover:border-scene-accent aria-pressed:border-scene-accent aria-pressed:bg-scene-accent aria-pressed:text-sky-a"
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
