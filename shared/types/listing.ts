/** Annonce telle qu'elle apparaît dans une liste (carte). Champs en snake_case, comme l'API. */
export interface ListingSummary {
  id: string
  title: string
  /** Quartier, ex. « Fidjrossè ». */
  district: string
  city: string
  /** Loyer mensuel en FCFA. */
  monthly_rent: number
  /** 0 pour un studio. */
  bedrooms: number
  furnished: boolean
  /** Caution gardée par Ekaaro jusqu'à la sortie du locataire. */
  deposit_protected: boolean
  cover_url: string | null
}
