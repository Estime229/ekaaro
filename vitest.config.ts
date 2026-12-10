import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'

/**
 * Deux familles de tests :
 * - tests/unit : logique pure (app/utils, shared, server/utils), sans navigateur, très rapides ;
 * - tests/nuxt : composants montés dans un environnement Nuxt (auto-imports, NuxtLink…).
 */
export default defineConfig({
  test: {
    passWithNoTests: true,
    projects: [
      {
        resolve: {
          alias: {
            '~': fileURLToPath(new URL('./app', import.meta.url)),
            '#shared': fileURLToPath(new URL('./shared', import.meta.url))
          }
        },
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/unit/**/*.test.ts']
        }
      },
      await defineVitestProject({
        test: {
          name: 'nuxt',
          environment: 'nuxt',
          include: ['tests/nuxt/**/*.test.ts'],
          environmentOptions: { nuxt: { domEnvironment: 'happy-dom' } }
        }
      })
    ]
  }
})
