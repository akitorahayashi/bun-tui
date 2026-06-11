export function moveSelection(
  currentIndex: number,
  direction: -1 | 1,
  itemCount: number,
): number {
  if (itemCount === 0) {
    return 0;
  }

  return Math.min(Math.max(currentIndex + direction, 0), itemCount - 1);
}

export function constrainSelection(currentIndex: number, itemCount: number) {
  if (itemCount === 0) {
    return 0;
  }

  return Math.min(currentIndex, itemCount - 1);
}
