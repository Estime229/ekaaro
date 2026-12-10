<script setup lang="ts">
import { House, MapPin, ShieldCheck } from '@lucide/vue'
import type { RouteLocationRaw } from 'vue-router'
import type { ListingSummary } from '#shared/types/listing'

/**
 * Carte d'une annonce dans une liste.
 * - `layout="stacked"` : grande image au-dessus, pour mettre une annonce en avant ;
 * - `layout="row"` : vignette à gauche, pour les listes compactes.
 * Avec `to`, toute la carte est cliquable (le lien est sur le titre et s'étend à la carte).
 */
const props = withDefaults(defineProps<{
  listing: ListingSummary
  layout?: 'stacked' | 'row'
  to?: RouteLocationRaw
}>(), {
  layout: 'stacked',
  to: undefined
})

const stacked = computed(() => props.layout === 'stacked')
const details = computed(() =>
  [bedroomsLabel(props.listing.bedrooms), props.listing.furnished && 'meublé'].filter(Boolean).join(' · ')
)
</script>

<template>
  <article
    class="relative overflow-hidden rounded-card border border-line bg-surface transition-shadow has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand"
    :class="[to && 'hover:shadow-card', !stacked && 'flex items-center gap-3 p-2.5']"
  >
    <div
      class="relative overflow-hidden"
      :class="stacked ? 'h-36' : 'size-16 shrink-0 rounded-chip'"
    >
      <img
        v-if="listing.cover_url"
        :src="listing.cover_url"
        alt=""
        loading="lazy"
        class="size-full object-cover"
      >
      <div
        v-else
        class="pattern-dots grid size-full place-items-center"
        :class="stacked ? 'bg-brand-soft text-brand/20' : 'bg-accent-soft text-accent/45'"
        aria-hidden="true"
      >
        <template v-if="stacked">
          <span class="absolute top-4 right-6 size-11 rounded-full bg-accent" />
          <House
            class="relative size-13 text-brand"
            :stroke-width="1.5"
          />
        </template>
      </div>
      <UiBadge
        v-if="stacked && listing.deposit_protected"
        tone="ok"
        surface
        class="absolute top-2.5 left-2.5"
      >
        <ShieldCheck aria-hidden="true" />
        Caution protégée
      </UiBadge>
    </div>

    <div :class="stacked ? 'px-3.5 pt-3 pb-3.5' : 'min-w-0'">
      <h3
        class="truncate font-semibold"
        :class="stacked ? 'text-[16.5px]' : 'text-[15px]'"
      >
        <NuxtLink
          v-if="to"
          :to="to"
          class="outline-hidden after:absolute after:inset-0"
        >
          {{ listing.title }}
        </NuxtLink>
        <template v-else>
          {{ listing.title }}
        </template>
      </h3>
      <p class="mt-0.5 flex items-center gap-1 text-[13.5px] text-muted">
        <MapPin
          class="size-[15px] shrink-0"
          aria-hidden="true"
        />
        <span class="truncate">{{ listing.district }}, {{ listing.city }}</span>
      </p>
      <p
        class="flex items-baseline justify-between gap-3"
        :class="stacked ? 'mt-2' : 'mt-1'"
      >
        <span
          class="font-display"
          :class="stacked ? 'text-lg' : 'text-[15px]'"
        >
          {{ formatFcfa(listing.monthly_rent) }}
          <span class="font-sans text-[13px] text-muted">/ mois</span>
        </span>
        <span
          v-if="stacked"
          class="text-[12.5px] text-muted"
        >{{ details }}</span>
      </p>
    </div>
  </article>
</template>
