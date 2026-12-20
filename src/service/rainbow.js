// Cycles through the 6-step highlight scale (--hl-1..6 in base.css).
export function rainbowColor(index) {
  return { color: `var(--hl-${(index % 6) + 1})` }
}
