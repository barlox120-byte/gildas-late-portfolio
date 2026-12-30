export function wrapIndex(index: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((index % length) + length) % length;
}

/**
 * Computes the shortest circular offset from `activeIndex` to `index`.
 * For example, with 4 slides and activeIndex = 0:
 * - index 0 -> 0 (center active card)
 * - index 1 -> 1 (right peeking card)
 * - index 3 -> -1 (left peeking card)
 * - index 2 -> 2 (far hidden card behind/offstage)
 */
export function getRelativeOffset(
  index: number,
  activeIndex: number,
  length: number
): number {
  if (length <= 0) {
    return 0;
  }
  const normalizedActive = wrapIndex(activeIndex, length);
  const normalizedIndex = wrapIndex(index, length);
  let diff = normalizedIndex - normalizedActive;
  const half = length / 2;

  if (diff > half) {
    diff -= length;
  } else if (diff <= -half) {
    diff += length;
  }

  return diff;
}

export function formatSlideCounter(index: number, length: number): string {
  if (length <= 0) {
    return '00 / 00';
  }
  const current = String(wrapIndex(index, length) + 1).padStart(2, '0');
  const total = String(length).padStart(2, '0');
  return `${current} / ${total}`;
}
