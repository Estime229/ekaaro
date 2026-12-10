/** « Studio », « 1 chambre », « 3 chambres ». */
export function bedroomsLabel(bedrooms: number): string {
  if (bedrooms <= 0) return 'Studio'
  return `${bedrooms}\u00A0chambre${bedrooms > 1 ? 's' : ''}`
}
