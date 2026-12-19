# Minetools

[![CI](https://github.com/bobywan/minetools/actions/workflows/ci.yml/badge.svg)](https://github.com/bobywan/minetools/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Node](https://img.shields.io/badge/Node.js-24%20LTS-green?logo=node.js)](https://nodejs.org/)
[![Biome](https://img.shields.io/badge/Biome-lint%20%26%20format-60A5FA?logo=biome)](https://biomejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

SPA d'outils d'aide pour Minecraft — design dark gaming, sans base de données, déployable en un clic sur Vercel.

## Fonctionnalités

| Page                | URL            | Description                                                    |
| ------------------- | -------------- | -------------------------------------------------------------- |
| Dashboard           | `/`            | Accueil avec accès rapide à tous les outils                    |
| Guide des Minerais  | `/minerais`    | Couches optimales, biomes et outils requis pour chaque minerai |
| Portail du Nether   | `/portail`     | Convertisseur de coordonnées Overworld ↔ Nether en temps réel  |
| Grimoire d'Alchimie | `/potions`     | Recettes de potions avec ingrédients dans l'ordre              |
| Registre des Coords | `/coordonnees` | Sauvegarde de lieux en `localStorage` (sans serveur)           |
| Échanges Villageois | `/villageois`  | Métiers rentables et leurs meilleures transactions             |
| Design System       | `/design`      | Référence des tokens et motifs d'interface                     |

## Stack

| Outil           | Usage                                                           |
| --------------- | --------------------------------------------------------------- |
| Next.js 16      | Framework fullstack (App Router, rendu statique)                |
| React 19        | UI — Server Components par défaut                               |
| Tailwind CSS v4 | Styles — tokens sémantiques via `@theme`, sans config file      |
| TypeScript 5    | Typage strict (`noUncheckedIndexedAccess`, `noImplicitReturns`) |
| BiomeJS v2      | Lint + format (remplace ESLint + Prettier)                      |
| Node.js 24 LTS  | Runtime                                                         |

## Démarrage rapide

```bash
# Installer les dépendances
npm install

# Copier les variables d'environnement
cp .env.example .env.local

# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

| Commande            | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Lance le serveur de dev avec message de démarrage |
| `npm run build`     | Build de production                               |
| `npm run start`     | Démarre le serveur de production                  |
| `npm run typecheck` | Vérifie les types TypeScript                      |
| `npm run lint`      | Analyse le code avec Biome                        |
| `npm run format`    | Formate le code avec Biome                        |
| `npm run check`     | Lint + format + imports en une commande           |
| `npm run ci`        | Vérification CI (lecture seule)                   |

## Structure du projet

```
.
├── app/
│   ├── coordonnees/page.tsx     # Page 4 : Registre des coordonnées
│   ├── design/page.tsx          # Page de référence du design system
│   ├── minerais/page.tsx        # Page 1 : Guide des minerais
│   ├── portail/page.tsx         # Page 2 : Calculateur portail Nether
│   ├── potions/page.tsx         # Page 3 : Grimoire d'alchimie
│   ├── villageois/page.tsx      # Page 5 : Guide des échanges villageois
│   ├── globals.css              # Tokens sémantiques Minecraft + thème dark
│   ├── layout.tsx               # Layout racine avec Sidebar
│   └── page.tsx                 # Dashboard d'accueil
├── components/
│   ├── Badge.tsx                # Badge sémantique réutilisable
│   ├── CoordManager.tsx         # Gestionnaire de coordonnées (localStorage)
│   ├── MineraiCard.tsx          # Carte minerai
│   ├── NavLink.tsx              # Lien de navigation avec état actif
│   ├── PortalCalculator.tsx     # Calculateur portail bidirectionnel
│   ├── PotionCard.tsx           # Carte potion dépliable
│   ├── Sidebar.tsx              # Sidebar de navigation
│   └── VillagerTable.tsx        # Tableau des échanges villageois
├── lib/data/
│   ├── minerais.ts              # Données statiques des minerais
│   ├── potions.ts               # Données statiques des potions
│   └── villageois.ts            # Données statiques des métiers villageois
├── .github/workflows/ci.yml     # GitHub Actions CI
├── .vscode/                     # Config VSCode
├── scripts/
│   └── dev-start.mjs            # Message de démarrage coloré
├── .env.example
├── biome.json
├── next.config.ts
└── tsconfig.json
```

## Design System

Le design system utilise des tokens sémantiques inspirés de l'univers Minecraft, définis dans `app/globals.css` via `@theme` Tailwind v4.

| Token       | Couleur                   | Inspiration                     |
| ----------- | ------------------------- | ------------------------------- |
| `brand-*`   | Vert émeraude             | Herbe, émeraude Minecraft       |
| `accent-*`  | Cyan glacé                | Diamant                         |
| `gold-*`    | Jaune doré                | Or Minecraft                    |
| `neutral-*` | Gris ardoise → obsidienne | Pierre, cobblestone, obsidienne |

**Règle absolue :** ne jamais utiliser de palettes Tailwind brutes (`green-500`, etc.) ni de couleurs hex dans les composants. La page `/design` sert de référence visuelle.

## Déploiement sur Vercel

Zero configuration requise. Connecte le dépôt GitHub à Vercel et déploie. Toutes les routes sont générées en statique (`○`), aucune variable d'environnement n'est nécessaire.

```bash
# Vérifier le build avant de pousser
npm run build
```

## Variables d'environnement

Aucune variable obligatoire pour ce projet. Copie `.env.example` vers `.env.local` si tu souhaites en ajouter.

## Licence

MIT
