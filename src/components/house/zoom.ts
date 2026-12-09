/** Zoom multiplies the fitted distance: below 1 is closer, above 1 further out. */
export const ZOOM = { min: 0.4, max: 1.6, step: 1.25 };

export function zoomBy(zoom: { current: number }, factor: number) {
  zoom.current = Math.min(ZOOM.max, Math.max(ZOOM.min, zoom.current * factor));
}
