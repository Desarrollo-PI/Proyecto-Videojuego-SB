/** A phone or a tablet without a mouse. The levels need a keyboard. */
export const isTouch = () =>
  window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false
