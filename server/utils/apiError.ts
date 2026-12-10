import type { ApiError, ApiErrorCode } from '#shared/types/api'

const STATUS: Record<ApiErrorCode, number> = {
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  VALIDATION: 422,
  CONFLICT: 409,
  INTERNAL: 500
}

/**
 * Erreur de l'API factice, au format du contrat : `throw apiError('NOT_FOUND', 'Logement inconnu')`.
 * Le corps de la réponse porte `data: { code, message, fields }`.
 */
export function apiError(code: ApiErrorCode, message: string, fields?: ApiError['fields']) {
  const data: ApiError = { code, message, ...(fields ? { fields } : {}) }
  return createError({ statusCode: STATUS[code], statusMessage: code, data })
}
