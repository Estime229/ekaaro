# Ekaaro

Plateforme de location au Bénin. Ce dépôt contient le front (Nuxt 4). Les données viennent pour
l'instant d'une API factice servie par le projet lui-même (`server/api`).

## Commandes

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint + types + tests, à lancer avant chaque commit
npm run build      # build de production
```

## Organisation

- `app/` : pages, layouts, composants, composables (`useApi` pour appeler l'API).
- `server/api/` : l'API factice. `shared/types/` : les types partagés entre le front et l'API.
- `tests/unit/` : logique pure, sans navigateur. `tests/nuxt/` : composants montés dans un
  environnement Nuxt (`mountSuspended`).
- `docs/identite/` : les pistes d'identité (PDF et sa source HTML). La piste retenue est la A, « Aube ».

## Identité

Tout est déclaré dans `app/assets/css/main.css`. La palette par défaut de Tailwind est retirée :
on n'utilise que des couleurs nommées par rôle.

| Rôle | Classe | Usage |
|---|---|---|
| Marque (indigo) | `bg-brand`, `text-brand` | boutons, liens, éléments actifs ; `brand-strong` au survol, `brand-soft` pour les fonds teintés |
| Accent (safran) | `bg-accent` | soleil, pastilles. Jamais en couleur de texte |
| Texte | `text-ink`, `text-muted` | texte principal, texte secondaire |
| Surfaces | `bg-ground`, `bg-surface`, `border-line` | fond des écrans, cartes et champs, bordures |
| États | `text-ok`, `bg-ok-soft`, `text-danger`, `bg-danger-soft` | argent protégé ou validé, erreurs |

- Polices : Figtree pour le texte (`font-sans`, par défaut), Young Serif pour les titres de page
  et de section (`font-display`, appliquée aux `h1` et `h2` ; les `h3` restent en Figtree). Young
  Serif n'a qu'une graisse : pas de `font-bold` sur un titre. Les polices sont téléchargées au
  build et servies par le site (`@nuxt/fonts`).
- Rayons : `rounded-chip`, `rounded-field`, `rounded-card`, `rounded-icon`. Ombre : `shadow-card`.
  Trame de points (remplace une photo absente) : `pattern-dots`, dont les points prennent la
  couleur du texte (`pattern-dots bg-brand-soft text-brand/20`).
- Logo : composant `<EkaaroLogo />`, dont la taille suit la taille de texte (`class="text-3xl"`).
  Variante `inverse` pour un fond indigo.
- Contrastes : `tests/unit/contrast.test.ts` vérifie que chaque association texte / fond atteint
  le niveau WCAG AA. Toute nouvelle association utilisée dans l'interface doit y être ajoutée.

## Composants

La page `/design` les montre tous, dans leurs variantes. Avant de créer un élément d'interface,
vérifier qu'il n'y existe pas déjà.

- `<UiButton>` : `variant` (`primary`, `secondary`, `ghost`, `danger`), `size` (`md`, `lg`),
  `block`, `loading`, `disabled`. Avec `to`, c'est un lien qui a l'apparence d'un bouton.
- `<UiField v-model>` : champ avec `label` (obligatoire), `hint`, `error`, `optional`. Slots
  `leading` (icône) et `trailing` (unité). Les autres attributs vont sur l'`<input>`.
- `<UiBadge>` : pastille, `tone` (`neutral`, `brand`, `accent`, `ok`, `danger`) ; `surface` pour
  la poser sur une photo.
- `<ListingCard :listing>` : carte d'annonce (`ListingSummary`, dans `shared/types/listing.ts`),
  `layout` `stacked` (mise en avant) ou `row` (liste compacte) ; avec `to`, toute la carte est
  cliquable.
- Formats : `formatFcfa(85000)` donne « 85 000 FCFA » avec les bonnes espaces insécables ;
  `bedroomsLabel(2)` donne « 2 chambres ».
