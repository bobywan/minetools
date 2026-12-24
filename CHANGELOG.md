# Changelog

Toutes les modifications notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

> **Fichier figé.** Les versions sont désormais posées au merge sur `main` et leurs notes publiées dans les
> [Releases GitHub](https://github.com/bobywan/minetools/releases) (voir [CONTRIBUTING.md](CONTRIBUTING.md#commits-et-versions)).

---

## [0.1.0] — 2026-06-03

### Ajouté

**Design System**

- Tokens sémantiques Minecraft dans `app/globals.css` via `@theme` Tailwind v4 : `brand-*` (émeraude), `accent-*` (diamant), `gold-*` (or), `neutral-*` (pierre/obsidienne)
- Tokens de surface : `--color-surface`, `--radius-card`, `--shadow-card`, `--shadow-card-brand`, `--shadow-card-accent`
- Composant `Badge` réutilisable avec 4 variantes sémantiques
- Page `/design` — référence visuelle complète : palette, typographie, badges, surfaces, actions

**Navigation**

- `Sidebar` fixe 240px avec logo, liens vers les 5 outils et le design system
- `NavLink` — mise en évidence de la page active via `usePathname`
- Layout racine mis à jour : thème dark forcé, intégration de la Sidebar

**Dashboard** (`/`)

- Page d'accueil avec 5 tuiles de navigation animées, glow coloré au survol selon l'accent de chaque outil

**Page 1 — Guide des Minerais** (`/minerais`)

- 10 minerais (Charbon, Fer, Or, Lapis, Redstone, Diamant, Émeraude, Quartz, Or du Nether, Ancien Débris)
- Barre de visualisation des couches de génération
- Badges rareté, outil requis et biomes spécifiques
- Données en `lib/data/minerais.ts`, rendu en Server Component pur

**Page 2 — Portail du Nether** (`/portail`)

- Calculateur bidirectionnel Overworld ↔ Nether en temps réel
- Division par 8 (OW → Nether) et multiplication par 8 (Nether → OW)
- Bouton "Copier" pour chaque résultat (`navigator.clipboard`)
- Bouton de réinitialisation
- Section d'explication du principe de conversion

**Page 3 — Grimoire d'Alchimie** (`/potions`)

- 12 potions (Force, Régénération, Vitesse, Soin, Invisibilité, Résistance au Feu, Respiration, Poison, Lenteur, Saut, Vision Nocturne, Carapace de Tortue)
- Cartes dépliables au clic affichant les ingrédients dans l'ordre de fabrication
- Badges "Prolongeable" et "Amplifiable II"
- Données en `lib/data/potions.ts`

**Page 4 — Registre des Coordonnées** (`/coordonnees`)

- Formulaire d'ajout (Nom, X, Y, Z, Note optionnelle) avec validation
- Persistance en `localStorage` — aucun serveur requis
- Liste des lieux sauvegardés avec suppression sécurisée (étape de confirmation)
- Hydratation côté client pour éviter les erreurs SSR

**Page 5 — Échanges Villageois** (`/villageois`)

- 5 métiers : Flécheur, Armurier, Cartographe, Prêtre, Bibliothécaire
- Tableau des échanges avec indication "Rentable" / "Standard"
- Notes contextuelles par échange
- Astuce de réinitialisation du villageois
- Données en `lib/data/villageois.ts`, rendu en Server Component pur

### Modifié

- `app/globals.css` — thème dark gaming remplace le thème light/dark générique du boilerplate
- `app/layout.tsx` — metadata mise à jour (titre `Minetools`, template `%s — Minetools`), Sidebar intégrée
- `app/page.tsx` — dashboard remplace la page placeholder du boilerplate
- `README.md` — documentation mise à jour pour Minetools (suppression des références à boby-boilerplate)
- `package.json` — nom mis à jour en `minetools`

### Supprimé

- `boby-boilerplate.code-workspace` — remplacé par `minetools.code-workspace`

### Technique

- Build production : 7 routes générées en statique (`○`), aucun rendu serveur dynamique
- TypeScript strict : zéro erreur (`noUncheckedIndexedAccess`, `noImplicitReturns`)
- BiomeJS : zéro lint error
