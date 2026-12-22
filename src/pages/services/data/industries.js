// Original arrangement expressed in grid-relative percentages, not generated
// breakpoint-specific DOM. Position values are x, y, and square size.
export const industries = [
  { name: 'Healthcare & Wellness', desktop: [0, 0, 258], mobile: [0, 59, 156], from: [-180, -70] },
  { name: 'Retail & Ecommerce', desktop: [283, 44, 213], mobile: [12, 231, 144], from: [-120, 0] },
  { name: 'Media & Entertainment', desktop: [520, 9, 248], mobile: [172, 145, 164], from: [120, 0] },
  { name: 'Finance & Fintech', desktop: [793, 80, 178], mobile: [172, 0, 128], from: [180, -70] },
  { name: 'AI & IT Services', desktop: [138, 283, 228], mobile: [48, 391, 108], from: [-180, 80] },
  { name: 'Edtech', desktop: [388, 283, 179], mobile: [172, 325, 108], from: [0, 100] },
  { name: 'Real Estate & Hospitality', desktop: [591, 282, 259], mobile: [172, 449, 144], from: [180, 80] },
]

export function industryPosition(tile) {
  const [dx, dy, dw] = tile.desktop
  const [mx, my, mw] = tile.mobile
  return {
    '--tile-x': dx / 971 * 100 + '%',
    '--tile-y': dy / 541 * 100 + '%',
    '--tile-width': dw / 971 * 100 + '%',
    '--tile-mobile-x': mx / 336 * 100 + '%',
    '--tile-mobile-y': my / 595 * 100 + '%',
    '--tile-mobile-width': mw / 336 * 100 + '%',
  }
}
