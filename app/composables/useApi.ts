import type { ApiError } from '#shared/types/api'

/** Erreur d'appel à l'API, avec le code du contrat (voir shared/types/api.ts). */
export class ApiRequestError extends Error {
  constructor(public readonly status: number, public readonly error: ApiError) {
    super(error.message)
  }
}

function toApiError(e: unknown): ApiRequestError {
  const err = e as { statusCode?: number, data?: { data?: ApiError } }
  const body = err.data?.data
  if (body?.code) return new ApiRequestError(err.statusCode ?? 500, body)
  return new ApiRequestError(err.statusCode ?? 0, { code: 'INTERNAL', message: e instanceof Error ? e.message : 'Erreur réseau' })
}

/**
 * Accès à l'API (factice pour l'instant, vraie plus tard) : seule l'adresse change,
 * via `runtimeConfig.public.apiBase`. Toute erreur ressort en ApiRequestError.
 */
export function useApi() {
  const { apiBase } = useRuntimeConfig().public
  const client = $fetch.create({ baseURL: apiBase })

  async function call<T>(path: string, options?: Parameters<typeof client>[1]): Promise<T> {
    try {
      return await client<T>(path, options as never)
    } catch (e) {
      throw toApiError(e)
    }
  }

  return {
    get: <T>(path: string, query?: Record<string, unknown>) => call<T>(path, { query }),
    post: <T>(path: string, body?: Record<string, unknown>) => call<T>(path, { method: 'POST', body }),
    patch: <T>(path: string, body?: Record<string, unknown>) => call<T>(path, { method: 'PATCH', body }),
    del: <T>(path: string) => call<T>(path, { method: 'DELETE' })
  }
}
