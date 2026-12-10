<script setup lang="ts">
import { ArrowRight, Search, ShieldCheck, Sofa } from '@lucide/vue'
import type { ListingSummary } from '#shared/types/listing'

/** Vitrine de l'identité et des composants de base : la référence pour construire les écrans. */
useSeoMeta({ title: 'Composants · Ekaaro', robots: 'noindex' })

const colors = [
  { token: 'brand', swatch: 'bg-brand', role: 'Marque : boutons, liens, éléments actifs' },
  { token: 'brand-strong', swatch: 'bg-brand-strong', role: 'Survol et appui' },
  { token: 'brand-soft', swatch: 'bg-brand-soft', role: 'Fonds teintés, option choisie' },
  { token: 'accent', swatch: 'bg-accent', role: 'Safran : soleil, pastilles. Jamais en texte' },
  { token: 'accent-soft', swatch: 'bg-accent-soft', role: 'Fond safran léger' },
  { token: 'ink', swatch: 'bg-ink', role: 'Texte principal' },
  { token: 'muted', swatch: 'bg-muted', role: 'Texte secondaire' },
  { token: 'ground', swatch: 'bg-ground', role: 'Fond des écrans' },
  { token: 'surface', swatch: 'bg-surface', role: 'Cartes et champs' },
  { token: 'line', swatch: 'bg-line', role: 'Bordures, séparateurs' },
  { token: 'ok', swatch: 'bg-ok', role: 'Argent protégé, validé' },
  { token: 'danger', swatch: 'bg-danger', role: 'Erreurs' }
]

const listings: ListingSummary[] = [
  { id: 'demo-1', title: 'Appartement 2 chambres', district: 'Fidjrossè', city: 'Cotonou', monthly_rent: 85000, bedrooms: 2, furnished: false, deposit_protected: true, cover_url: null },
  { id: 'demo-2', title: 'Maison 3 chambres avec cour', district: 'Tokpota', city: 'Porto-Novo', monthly_rent: 120000, bedrooms: 3, furnished: false, deposit_protected: false, cover_url: null },
  { id: 'demo-3', title: 'Studio meublé', district: 'Akpakpa', city: 'Cotonou', monthly_rent: 45000, bedrooms: 0, furnished: true, deposit_protected: true, cover_url: null },
  { id: 'demo-4', title: 'Chambre salon', district: 'Godomey', city: 'Abomey-Calavi', monthly_rent: 35000, bedrooms: 1, furnished: false, deposit_protected: false, cover_url: null }
]

const search = ref('')
const rent = ref('85000')
const phone = ref('')
const phoneError = computed(() => {
  const digits = phone.value.replace(/\s/g, '')
  return digits && !/^01\d{8}$/.test(digits) ? 'Le numéro commence par 01 et compte 10 chiffres.' : undefined
})

const paying = ref(false)
function pay() {
  paying.value = true
  setTimeout(() => (paying.value = false), 1500)
}
</script>

<template>
  <main class="mx-auto max-w-5xl px-5 py-10">
    <NuxtLink
      to="/"
      class="inline-block text-2xl"
    >
      <EkaaroLogo />
    </NuxtLink>
    <h1 class="mt-8 text-4xl">
      Composants
    </h1>
    <p class="mt-2 max-w-2xl text-lg text-muted">
      L'identité «&nbsp;Aube&nbsp;» et les composants de base, tels qu'ils s'affichent dans l'application.
    </p>

    <section class="mt-14">
      <h2 class="text-2xl">
        Logo
      </h2>
      <div class="mt-4 flex flex-wrap items-center gap-4">
        <div class="rounded-card bg-surface px-7 py-6 text-4xl">
          <EkaaroLogo />
        </div>
        <div class="rounded-card bg-brand px-7 py-6 text-4xl">
          <EkaaroLogo inverse />
        </div>
        <div class="grid size-20 place-items-center rounded-icon bg-brand text-4xl">
          <EkaaroLogo
            inverse
            mark-only
          />
        </div>
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Couleurs
      </h2>
      <ul class="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
        <li
          v-for="color in colors"
          :key="color.token"
        >
          <div
            class="h-14 rounded-chip border border-line"
            :class="color.swatch"
          />
          <p class="mt-2 font-mono text-[13px] font-medium">
            {{ color.token }}
          </p>
          <p class="text-[13px] text-muted">
            {{ color.role }}
          </p>
        </li>
      </ul>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Typographie
      </h2>
      <div class="mt-4 space-y-3 rounded-card bg-surface p-6">
        <p class="font-display text-4xl leading-tight">
          Titre de page, Young Serif
        </p>
        <p class="font-display text-2xl">
          Titre de section, Young Serif
        </p>
        <p class="text-lg font-semibold">
          Titre de carte ou de bloc, Figtree semi-gras
        </p>
        <p>Texte courant en Figtree&nbsp;: appartement 2&nbsp;chambres à Fidjrossè, à cinq minutes de la plage.</p>
        <p class="text-sm text-muted">
          Texte secondaire&nbsp;: publié il y a 2&nbsp;jours.
        </p>
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Boutons
      </h2>
      <div class="mt-4 space-y-5 rounded-card bg-surface p-6">
        <div class="flex flex-wrap items-center gap-3">
          <UiButton>Principal</UiButton>
          <UiButton variant="secondary">
            Secondaire
          </UiButton>
          <UiButton variant="ghost">
            Discret
          </UiButton>
          <UiButton variant="danger">
            Supprimer l'annonce
          </UiButton>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <UiButton to="/">
            Lien vers l'accueil
            <ArrowRight aria-hidden="true" />
          </UiButton>
          <UiButton disabled>
            Désactivé
          </UiButton>
          <UiButton
            variant="secondary"
            loading
          >
            En cours
          </UiButton>
        </div>
        <div class="max-w-sm">
          <UiButton
            size="lg"
            block
            :loading="paying"
            @click="pay"
          >
            Payer {{ formatFcfa(85000) }}
          </UiButton>
          <p class="mt-2 text-sm text-muted">
            Grand bouton pleine largeur, pour l'action principale d'un écran. Cliquez pour voir l'attente.
          </p>
        </div>
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Champs
      </h2>
      <div class="mt-4 grid gap-6 rounded-card bg-surface p-6 sm:grid-cols-2">
        <UiField
          v-model="search"
          label="Où voulez-vous habiter&#8239;?"
          type="search"
          placeholder="Quartier, ville…"
        >
          <template #leading>
            <Search aria-hidden="true" />
          </template>
        </UiField>
        <UiField
          v-model="phone"
          label="Numéro Mobile Money"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
          placeholder="01 XX XX XX XX"
          hint="Le reçu sera envoyé par SMS à ce numéro."
          :error="phoneError"
        />
        <UiField
          v-model="rent"
          label="Loyer mensuel"
          inputmode="numeric"
        >
          <template #trailing>
            FCFA
          </template>
        </UiField>
        <UiField
          label="Référence du bail"
          optional
          disabled
          model-value="Attribuée après signature"
        />
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Pastilles
      </h2>
      <div class="mt-4 space-y-4 rounded-card bg-surface p-6">
        <div class="flex flex-wrap gap-2">
          <UiBadge>Neutre</UiBadge>
          <UiBadge tone="brand">
            Nouveau
          </UiBadge>
          <UiBadge tone="accent">
            Avant le 5&nbsp;janvier
          </UiBadge>
          <UiBadge tone="ok">
            <ShieldCheck aria-hidden="true" />
            Caution protégée
          </UiBadge>
          <UiBadge tone="danger">
            Paiement en retard
          </UiBadge>
        </div>
        <div class="pattern-dots flex flex-wrap gap-2 rounded-chip bg-brand-soft p-4 text-brand/20">
          <UiBadge
            tone="ok"
            surface
          >
            <ShieldCheck aria-hidden="true" />
            Caution protégée
          </UiBadge>
          <UiBadge
            tone="brand"
            surface
          >
            <Sofa aria-hidden="true" />
            Meublé
          </UiBadge>
        </div>
        <p class="text-sm text-muted">
          Sur une photo ou une trame, la pastille prend un fond blanc (option surface).
        </p>
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-2xl">
        Cartes d'annonce
      </h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <ListingCard
          v-for="listing in listings.slice(0, 2)"
          :key="listing.id"
          :listing="listing"
        />
      </div>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <ListingCard
          v-for="listing in listings.slice(2)"
          :key="listing.id"
          :listing="listing"
          layout="row"
        />
      </div>
      <p class="mt-3 text-sm text-muted">
        En haut, la carte mise en avant&#8239;; en bas, la version compacte pour les listes. Sans photo, une trame la remplace.
      </p>
    </section>
  </main>
</template>
