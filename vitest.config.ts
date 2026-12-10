import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/** Tests unitaires de la logique pure (app/utils, shared, server/utils) : pas de navigateur. */
export default defineConfig({
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app', import.meta.url)),
      '#shared': fileURLToPath(new URL('./shared', import.meta.url))
    }
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    passWithNoTests: true
  }
})
