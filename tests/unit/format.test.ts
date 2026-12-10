import { describe, expect, it } from 'vitest'
import { bedroomsLabel } from '~/utils/listing'
import { formatFcfa } from '~/utils/money'

describe('formatFcfa', () => {
  it('sépare les milliers par une espace fine insécable et colle « FCFA » au montant', () => {
    expect(formatFcfa(85000)).toBe('85\u202F000\u00A0FCFA')
    expect(formatFcfa(1250000)).toBe('1\u202F250\u202F000\u00A0FCFA')
  })

  it('affiche zéro et arrondit à l\'unité', () => {
    expect(formatFcfa(0)).toBe('0\u00A0FCFA')
    expect(formatFcfa(999.6)).toBe('1\u202F000\u00A0FCFA')
  })
})

describe('bedroomsLabel', () => {
  it('nomme le studio et accorde « chambre »', () => {
    expect(bedroomsLabel(0)).toBe('Studio')
    expect(bedroomsLabel(1)).toBe('1\u00A0chambre')
    expect(bedroomsLabel(3)).toBe('3\u00A0chambres')
  })
})
