"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CameraRig } from "./CameraRig";
import { HouseShell } from "./HouseShell";
import { Lighting } from "./Lighting";
import { Rooms } from "./Rooms";
import { OFFSET, VIEWS, type ViewId } from "./views";

export function HouseScene() {
  const [viewId, setViewId] = useState<ViewId>("house");
  const view = VIEWS.find(({ id }) => id === viewId) ?? VIEWS[0];

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0">
          {/* Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
              touch-pan-y leaves vertical swipes to the browser so phones still scroll past; sideways ones turn the house. */}
          <Canvas
            aria-hidden
            dpr={[1, 2]}
            camera={{ fov: 35 }}
            className="cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <CameraRig view={view} />
            <group position={OFFSET}>
              {/* Inside the group: the room lights are placed in house coordinates. */}
              <Lighting />
              <HouseShell />
              <Rooms />
            </group>
          </Canvas>
        </div>
      </div>

      <nav aria-label="Go to a part of the house" className="flex flex-wrap gap-2">
        {VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === viewId}
            onClick={() => setViewId(id)}
            className="rounded-full border border-scene-muted/40 px-3 py-1 font-mono text-sm text-scene-fg transition-colors hover:border-scene-accent aria-pressed:border-scene-accent aria-pressed:bg-scene-accent aria-pressed:text-sky-a"
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
