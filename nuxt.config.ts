import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts'],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Ekaaro',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#26338c' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      /**
       * Adresse de l'API appelée par le front. Pour l'instant, l'API factice de ce projet
       * (server/api, même origine). Le jour où le backend existe : NUXT_PUBLIC_API_BASE.
       */
      apiBase: '/api'
    }
  },

  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [tailwindcss()]
  },

  /** Style de code vérifié par ESLint : sans point-virgule, guillemets simples, pas de virgule finale. */
  eslint: {
    config: {
      stylistic: { commaDangle: 'never', braceStyle: '1tbs' }
    }
  },

  /**
   * Polices de l'identité, téléchargées au build et servies par le site. latin-ext ajoute les
   * lettres latines étendues (noms propres, langues locales) ; le navigateur ne le télécharge que
   * si la page en contient.
   */
  fonts: {
    defaults: { subsets: ['latin', 'latin-ext'] },
    families: [
      { name: 'Figtree', weights: [400, 500, 600, 700] },
      { name: 'Young Serif', weights: [400] }
    ]
  }
})
