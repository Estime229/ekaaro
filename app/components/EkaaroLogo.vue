<script setup lang="ts">
/**
 * Logo d'Ekaaro : un soleil qui se lève sur l'horizon, suivi du nom.
 * Sa taille suit la taille de texte du parent (ex. class="text-3xl").
 * `inverse` : pour un fond indigo (horizon et nom en blanc). `markOnly` : le soleil seul.
 */
withDefaults(defineProps<{ inverse?: boolean, markOnly?: boolean }>(), {
  inverse: false,
  markOnly: false
})
</script>

<template>
  <span
    class="inline-flex items-center gap-[0.3em] leading-none"
    role="img"
    aria-label="Ekaaro"
  >
    <svg
      class="h-[0.72em] w-auto shrink-0"
      viewBox="0 0 46 30"
      aria-hidden="true"
    >
      <path
        class="fill-accent"
        d="M5 25a18 18 0 0 1 36 0z"
      />
      <rect
        :class="inverse ? 'fill-white' : 'fill-brand'"
        y="26"
        width="46"
        height="4"
        rx="2"
      />
    </svg>
    <span
      v-if="!markOnly"
      class="font-display"
      :class="inverse ? 'text-white' : 'text-brand'"
    >ekaaro</span>
  </span>
</template>
