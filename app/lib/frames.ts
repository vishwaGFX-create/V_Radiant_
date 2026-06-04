// Shared globe-frame cache. The preloader fills it; the globe scene reads from it,
// so the 240 extracted frames are decoded exactly once.
import { FRAME_COUNT } from "../data";

export const TOTAL = FRAME_COUNT;

export function frameSrc(index1: number): string {
  return `/frames/frame-${String(index1).padStart(3, "0")}.jpg`;
}

// Index 0 .. TOTAL-1 -> decoded image (or undefined until loaded)
export const frameImages: Array<HTMLImageElement | undefined> = new Array(TOTAL);

let loadStarted = false;
let loadPromise: Promise<void> | null = null;

function loadOne(i: number): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      frameImages[i] = img;
      resolve();
    };
    img.onerror = () => resolve(); // never block on a single missing frame
    img.src = frameSrc(i + 1);
  });
}

/**
 * Loads every frame with bounded concurrency, reporting 0..1 progress.
 * Safe to call multiple times — subsequent calls reuse the first run.
 */
export function loadAllFrames(onProgress?: (p: number) => void): Promise<void> {
  if (loadPromise) {
    // Replay current progress for late subscribers.
    const done = frameImages.filter(Boolean).length;
    onProgress?.(done / TOTAL);
    return loadPromise;
  }
  loadStarted = true;
  const concurrency = 10;
  let cursor = 0;
  let completed = 0;

  loadPromise = new Promise<void>((resolve) => {
    const next = (): void => {
      if (cursor >= TOTAL) {
        if (completed >= TOTAL) resolve();
        return;
      }
      const i = cursor++;
      loadOne(i).then(() => {
        completed++;
        onProgress?.(completed / TOTAL);
        if (completed >= TOTAL) resolve();
        else next();
      });
    };
    for (let k = 0; k < concurrency; k++) next();
  });

  return loadPromise;
}

export function isLoadStarted(): boolean {
  return loadStarted;
}

// Nearest already-decoded frame to `i` — keeps scrubbing smooth while loading.
export function nearestLoaded(i: number): HTMLImageElement | undefined {
  if (frameImages[i]) return frameImages[i];
  for (let d = 1; d < TOTAL; d++) {
    if (frameImages[i - d]) return frameImages[i - d];
    if (frameImages[i + d]) return frameImages[i + d];
  }
  return undefined;
}
