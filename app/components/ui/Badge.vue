<script setup lang="ts">
/**
 * Pastille d'information : « Caution protégée », « Meublé »… Une icône Lucide peut précéder le texte.
 * `surface` : fond blanc, pour une pastille posée sur une photo.
 */
const props = withDefaults(defineProps<{
  tone?: 'neutral' | 'brand' | 'accent' | 'ok' | 'danger'
  surface?: boolean
}>(), {
  tone: 'neutral',
  surface: false
})

/** Le safran n'est jamais une couleur de texte : sur fond safran ou blanc, la pastille « accent » écrit en encre. */
const soft = {
  neutral: 'bg-ground text-muted',
  brand: 'bg-brand-soft text-brand',
  accent: 'bg-accent text-ink',
  ok: 'bg-ok-soft text-ok',
  danger: 'bg-danger-soft text-danger'
}
const onSurface = {
  neutral: 'text-muted',
  brand: 'text-brand',
  accent: 'text-ink',
  ok: 'text-ok',
  danger: 'text-danger'
}

const classes = computed(() => props.surface ? ['bg-surface shadow-card', onSurface[props.tone]] : soft[props.tone])
</script>

<template>
  <span
    class="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] font-semibold whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0"
    :class="classes"
  ><slot /></span>
</template>
