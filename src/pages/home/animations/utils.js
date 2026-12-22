export function visible(element) {
  return element && element.getClientRects().length > 0
}

/** One equally sized scroll interval for every card, including the endpoints. */
export function getScrollStage(progress, count) {
  return Math.max(0, Math.min(count - 1, Math.floor(progress * count)))
}
