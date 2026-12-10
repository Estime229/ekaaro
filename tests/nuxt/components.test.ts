import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import UiButton from '~/components/ui/Button.vue'
import UiField from '~/components/ui/Field.vue'
import ListingCard from '~/components/listing/ListingCard.vue'
import type { ListingSummary } from '#shared/types/listing'

describe('UiButton', () => {
  it('est un vrai bouton de type « button » par défaut', async () => {
    const wrapper = await mountSuspended(UiButton, { slots: { default: () => 'Valider' } })
    const button = wrapper.find('button')
    expect(button.attributes('type')).toBe('button')
    expect(button.text()).toBe('Valider')
  })

  it('devient un lien avec `to`', async () => {
    const wrapper = await mountSuspended(UiButton, { props: { to: '/design' }, slots: { default: () => 'Voir' } })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.find('a').attributes('href')).toBe('/design')
  })

  it('pendant le chargement, se désactive et garde son libellé lisible', async () => {
    const wrapper = await mountSuspended(UiButton, { props: { loading: true }, slots: { default: () => 'Payer' } })
    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
    expect(button.attributes('aria-busy')).toBe('true')
    expect(button.text()).toContain('Payer')
  })
})

describe('UiField', () => {
  it('relie le libellé au champ et transmet les attributs à l\'input', async () => {
    const wrapper = await mountSuspended(UiField, {
      props: { label: 'Numéro', placeholder: '01 XX XX XX XX' },
      attrs: { class: 'mt-4' }
    })
    const input = wrapper.find('input')
    expect(wrapper.find('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('placeholder')).toBe('01 XX XX XX XX')
    expect(input.classes()).not.toContain('mt-4')
    expect(wrapper.classes()).toContain('mt-4')
  })

  it('signale l\'erreur au lecteur d\'écran', async () => {
    const wrapper = await mountSuspended(UiField, {
      props: { label: 'Numéro', hint: 'Pour le reçu.', error: 'Numéro incomplet.' }
    })
    const input = wrapper.find('input')
    expect(input.attributes('aria-invalid')).toBe('true')
    const ids = input.attributes('aria-describedby')!.split(' ')
    const texts = ids.map(id => wrapper.find(`[id="${id}"]`).text())
    expect(texts).toEqual(['Numéro incomplet.', 'Pour le reçu.'])
  })

  it('met à jour la valeur liée (v-model)', async () => {
    const wrapper = await mountSuspended(UiField, { props: { label: 'Quartier', modelValue: '' } })
    await wrapper.find('input').setValue('Fidjrossè')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Fidjrossè'])
  })
})

describe('ListingCard', () => {
  const listing: ListingSummary = {
    id: 'demo-1',
    title: 'Appartement 2 chambres',
    district: 'Fidjrossè',
    city: 'Cotonou',
    monthly_rent: 85000,
    bedrooms: 2,
    furnished: true,
    deposit_protected: true,
    cover_url: null
  }

  it('affiche le loyer, le lieu et les détails', async () => {
    const wrapper = await mountSuspended(ListingCard, { props: { listing } })
    const text = wrapper.text()
    expect(text).toContain('85\u202F000\u00A0FCFA')
    expect(text).toContain('Fidjrossè, Cotonou')
    expect(text).toContain('2\u00A0chambres · meublé')
  })

  it('n\'affiche « Caution protégée » que si la caution est gardée', async () => {
    const protectedCard = await mountSuspended(ListingCard, { props: { listing } })
    expect(protectedCard.text()).toContain('Caution protégée')
    const plainCard = await mountSuspended(ListingCard, { props: { listing: { ...listing, deposit_protected: false } } })
    expect(plainCard.text()).not.toContain('Caution protégée')
  })

  it('montre la photo quand elle existe, une trame sinon', async () => {
    const withPhoto = await mountSuspended(ListingCard, { props: { listing: { ...listing, cover_url: '/photo.jpg' } } })
    expect(withPhoto.find('img').attributes('src')).toBe('/photo.jpg')
    const withoutPhoto = await mountSuspended(ListingCard, { props: { listing } })
    expect(withoutPhoto.find('img').exists()).toBe(false)
    expect(withoutPhoto.find('.pattern-dots').exists()).toBe(true)
  })

  it('devient cliquable avec `to`', async () => {
    const wrapper = await mountSuspended(ListingCard, { props: { listing, to: '/annonces/demo-1' } })
    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('/annonces/demo-1')
    expect(link.text()).toBe('Appartement 2 chambres')
  })
})
