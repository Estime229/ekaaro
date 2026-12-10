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
- `tests/` : tests Vitest.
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

- Polices : Figtree pour le texte (`font-sans`, par défaut), Young Serif pour les titres
  (`font-display`, appliquée aux `h1` à `h3`). Young Serif n'a qu'une graisse : pas de `font-bold`
  sur un titre. Les polices sont téléchargées au build et servies par le site (`@nuxt/fonts`).
- Rayons : `rounded-chip`, `rounded-field`, `rounded-card`, `rounded-icon`. Ombre : `shadow-card`.
- Logo : composant `<EkaaroLogo />`, dont la taille suit la taille de texte (`class="text-3xl"`).
  Variante `inverse` pour un fond indigo.
- Contrastes : `tests/contrast.test.ts` vérifie que chaque association texte / fond atteint le
  niveau WCAG AA. Toute nouvelle association utilisée dans l'interface doit y être ajoutée.
