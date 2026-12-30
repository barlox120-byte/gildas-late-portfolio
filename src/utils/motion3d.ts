export interface TiltResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export interface ScrollParallaxResult {
  /** Normalized scroll position from -1 (below viewport) to 1 (above viewport) */
  progress: number;
  phoneY: number;
  phoneRotateX: number;
  photoY: number;
  chipAY: number;
  chipBY: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * clamp(amount, 0, 1);
}

/**
 * Computes bounded 3D tilt angles and specular glare percentages from pointer coordinates
 * normalized within a stage element's bounding rect.
 */
export function computePointerTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 10
): TiltResult {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 35 };
  }

  const nx = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ny = clamp((clientY - rect.top) / rect.height, 0, 1);

  const rotateY = (nx - 0.5) * 2 * maxDeg;
  const rotateX = (0.5 - ny) * 2 * maxDeg;

  return {
    rotateX: Number(rotateX.toFixed(3)),
    rotateY: Number(rotateY.toFixed(3)),
    glareX: Number((nx * 100).toFixed(2)),
    glareY: Number((ny * 100).toFixed(2)),
  };
}

/**
 * Computes multi-plane compositor-only parallax offsets for a showcase card
 * based on its vertical position relative to the viewport center.
 */
export function computeScrollParallax(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): ScrollParallaxResult {
  if (viewportHeight <= 0) {
    return { progress: 0, phoneY: 0, phoneRotateX: 0, photoY: 0, chipAY: 0, chipBY: 0 };
  }

  const elementCenter = elementTop + elementHeight / 2;
  const viewportCenter = viewportHeight / 2;
  const travel = (viewportHeight + elementHeight) / 2;
  const rawProgress = travel > 0 ? (viewportCenter - elementCenter) / travel : 0;
  const progress = clamp(rawProgress, -1, 1);

  return {
    progress: Number(progress.toFixed(4)),
    phoneY: Number((-progress * 16).toFixed(2)),
    phoneRotateX: Number((progress * 6.5).toFixed(2)),
    photoY: Number((progress * 14).toFixed(2)),
    chipAY: Number((-progress * 30).toFixed(2)),
    chipBY: Number((-progress * 20).toFixed(2)),
  };
}
