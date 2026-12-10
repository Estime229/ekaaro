<script setup lang="ts">
/** Page provisoire : montre l'identité appliquée et vérifie que l'API factice répond. */
const api = useApi()
const { data: health } = await useAsyncData('health', () => api.get<{ status: string, mock: boolean }>('/health'))
const online = computed(() => health.value?.status === 'ok')
</script>

<template>
  <main class="mx-auto max-w-xl px-5 py-10">
    <EkaaroLogo class="text-3xl" />
    <h1 class="mt-12 text-4xl leading-tight">
      Bien chez soi dès le premier matin.
    </h1>
    <p class="mt-3 text-lg text-muted">
      Les premiers écrans arrivent bientôt.
    </p>
    <p
      class="mt-8 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold shadow-card"
      :class="online ? 'text-ok' : 'text-danger'"
    >
      <span
        class="size-2 rounded-full"
        :class="online ? 'bg-ok' : 'bg-danger'"
        aria-hidden="true"
      />
      API factice {{ online ? 'en ligne' : 'injoignable' }}
    </p>
    <div class="mt-6">
      <UiButton
        to="/design"
        variant="secondary"
      >
        Voir les composants
      </UiButton>
    </div>
  </main>
</template>
