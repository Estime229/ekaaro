<script setup lang="ts">
import { CircleAlert } from '@lucide/vue'

/**
 * Champ de saisie avec son libellé, une aide facultative et le message d'erreur, tous reliés au
 * champ pour les lecteurs d'écran. Slots `leading` et `trailing` : icône ou unité (« FCFA »).
 * Les autres attributs (placeholder, autocomplete, inputmode, required…) vont sur l'<input> ;
 * class et style restent sur le bloc entier.
 */
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ default: '' })

const props = withDefaults(defineProps<{
  label: string
  type?: 'text' | 'email' | 'tel' | 'password' | 'search' | 'url'
  hint?: string
  error?: string
  optional?: boolean
}>(), {
  type: 'text',
  hint: undefined,
  error: undefined,
  optional: false
})

const attrs = useAttrs()
const inputAttrs = computed(() => Object.fromEntries(
  Object.entries(attrs).filter(([key]) => key !== 'class' && key !== 'style')
))

const id = useId()
const hintId = `${id}-aide`
const errorId = `${id}-erreur`
const describedBy = computed(() =>
  [props.error && errorId, props.hint && hintId].filter(Boolean).join(' ') || undefined
)
</script>

<template>
  <div
    :class="attrs.class"
    :style="attrs.style"
  >
    <label
      :for="id"
      class="mb-1.5 block text-sm font-semibold"
    >
      {{ label }}
      <span
        v-if="optional"
        class="font-normal text-muted"
      >(facultatif)</span>
    </label>
    <div
      class="flex h-12 items-center gap-2.5 rounded-field border bg-surface px-3.5 transition-colors focus-within:border-brand focus-within:ring-3 focus-within:ring-brand-soft has-[input:disabled]:bg-ground"
      :class="error ? 'border-danger' : 'border-line'"
    >
      <span
        v-if="$slots.leading"
        class="flex shrink-0 text-muted [&_svg]:size-5"
      ><slot name="leading" /></span>
      <input
        :id="id"
        v-model="model"
        :type="type"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy"
        class="h-full min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-hidden placeholder:text-muted disabled:cursor-not-allowed"
        v-bind="inputAttrs"
      >
      <span
        v-if="$slots.trailing"
        class="shrink-0 text-sm font-medium text-muted"
      ><slot name="trailing" /></span>
    </div>
    <p
      v-if="hint"
      :id="hintId"
      class="mt-1.5 text-sm text-muted"
    >
      {{ hint }}
    </p>
    <p
      v-if="error"
      :id="errorId"
      class="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger"
    >
      <CircleAlert
        class="size-4 shrink-0"
        aria-hidden="true"
      />
      {{ error }}
    </p>
  </div>
</template>
