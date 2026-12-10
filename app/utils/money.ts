const fcfa = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

/**
 * Montant en francs CFA à la française : « 85 000 FCFA ». L'espace des milliers est une espace
 * fine insécable et celle devant « FCFA » est insécable : le montant ne se coupe jamais en fin de ligne.
 */
export function formatFcfa(amount: number): string {
  return `${fcfa.format(amount)}\u00A0FCFA`
}
