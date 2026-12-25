"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

type Draw = (context: CanvasRenderingContext2D, width: number, height: number) => void;

/** A picture drawn with the browser's own 2D canvas, for putting real text on 3D things. */
export function useTexture(width: number, height: number, draw: Draw): CanvasTexture {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (context) draw(context, width, height);
    const made = new CanvasTexture(canvas);
    made.colorSpace = SRGBColorSpace;
    made.anisotropy = 4;
    return made;
  }, [width, height, draw]);

  // Graphics memory isn't garbage collected, so it has to be handed back.
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

/** The site's font, by the name the browser knows it as. */
export const siteFont = () => getComputedStyle(document.body).fontFamily;

/** Cuts text to fit, ending in an ellipsis. */
export function fitText(context: CanvasRenderingContext2D, text: string, width: number): string {
  if (context.measureText(text).width <= width) return text;
  const letters = [...text];
  while (letters.length && context.measureText(`${letters.join("")}…`).width > width) letters.pop();
  return `${letters.join("").trimEnd()}…`;
}
