<script setup lang="ts">
import { LoaderCircle } from '@lucide/vue'
import type { RouteLocationRaw } from 'vue-router'
import { NuxtLink } from '#components'

/**
 * Bouton de l'interface. Avec `to`, c'est un lien (NuxtLink) qui a l'apparence d'un bouton.
 * `loading` désactive le bouton et affiche un indicateur sans changer sa largeur ; le libellé
 * reste lisible par les lecteurs d'écran.
 */
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  to?: RouteLocationRaw
  block?: boolean
  loading?: boolean
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  to: undefined,
  block: false,
  loading: false,
  disabled: false
})

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-strong',
  secondary: 'border border-line bg-surface text-ink hover:border-brand hover:text-brand',
  ghost: 'text-brand hover:bg-brand-soft',
  danger: 'bg-danger text-white hover:brightness-90'
}

const sizes = {
  md: 'h-11 px-4 text-[15px]',
  lg: 'h-13 px-6 text-base'
}

const bindings = computed(() => props.to
  ? { to: props.to }
  : { 'type': props.type, 'disabled': props.disabled || props.loading, 'aria-busy': props.loading || undefined })
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    v-bind="bindings"
    class="relative inline-flex items-center justify-center gap-2 rounded-field font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-5 [&_svg]:shrink-0"
    :class="[variants[variant], sizes[size], block && 'w-full']"
  >
    <span
      class="inline-flex items-center gap-2"
      :class="loading && 'opacity-0'"
    ><slot /></span>
    <LoaderCircle
      v-if="loading"
      class="absolute animate-spin"
      aria-hidden="true"
    />
  </component>
</template>
