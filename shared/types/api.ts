/**
 * Contrat de l'API, partagé par le front (app/) et l'API factice (server/).
 * Le jour où le vrai backend existe, ces types deviennent sa spécification : il doit
 * renvoyer exactement ces formes, en snake_case ou en camelCase mais jamais les deux.
 */

/**
 * Codes d'erreur stables. Le front décide du message à afficher à partir du code,
 * jamais en comparant le texte renvoyé par l'API.
 */
export type ApiErrorCode
  = | 'UNAUTHENTICATED'
    | 'FORBIDDEN'
    | 'NOT_FOUND'
    | 'VALIDATION'
    | 'CONFLICT'
    | 'INTERNAL'

export interface ApiError {
  code: ApiErrorCode
  /** Message technique pour les journaux ; l'écran affiche le texte choisi par le front. */
  message: string
  /** Erreurs par champ de formulaire, pour VALIDATION. */
  fields?: Record<string, string>
}

export interface Paginated<T> {
  items: T[]
  page: number
  page_size: number
  total: number
}
