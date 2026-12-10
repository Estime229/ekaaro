import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Garde-fou de l'identité : chaque association texte / fond utilisée par l'interface doit
 * atteindre le contraste WCAG AA (4,5 pour 1). Les couleurs sont lues dans main.css : changer une
 * teinte qui rend un texte illisible fait échouer ce test.
 */
const css = readFileSync(fileURLToPath(new URL('../../app/assets/css/main.css', import.meta.url)), 'utf8')
const colors = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/gi)].map(([, name, hex]) => [name, hex])
) as Record<string, string>

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}

/** [texte, fond] */
const pairs: Array<[string, string]> = [
  ['ink', 'surface'], ['ink', 'ground'], ['ink', 'brand-soft'], ['ink', 'accent'], ['ink', 'accent-soft'],
  ['muted', 'surface'], ['muted', 'ground'], ['muted', 'brand-soft'],
  ['brand', 'surface'], ['brand', 'ground'], ['brand', 'brand-soft'],
  ['white', 'brand'], ['white', 'brand-strong'], ['on-brand-muted', 'brand'], ['on-brand-muted', 'brand-strong'],
  ['ok', 'surface'], ['ok', 'ground'], ['ok', 'ok-soft'],
  ['danger', 'surface'], ['danger', 'ground'], ['danger', 'danger-soft'], ['white', 'danger']
]

describe('contrastes de la palette', () => {
  it.each(pairs)('%s sur %s atteint 4,5 pour 1', (text, background) => {
    expect(colors[text], `couleur ${text} absente de main.css`).toBeDefined()
    expect(colors[background], `couleur ${background} absente de main.css`).toBeDefined()
    expect(contrast(colors[text]!, colors[background]!)).toBeGreaterThanOrEqual(4.5)
  })
})
