export function advanceReturnReveal(phase, scrollY, maxScroll) {
  if (phase === 'done' || maxScroll <= 80) return phase;
  if (phase === 'seeking' && scrollY > 80 && scrollY >= maxScroll - 100) return 'at-bottom';
  if (phase === 'at-bottom' && scrollY <= 24) return 'done';
  return phase;
}
