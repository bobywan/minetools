<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Projet minetools

SPA d'outils d'aide pour Minecraft (Next.js 16, React 19, Tailwind CSS v4), sans base de données, déployée sur Vercel.

- Vérification avant commit : `npm run typecheck` puis `npm run ci` (Biome).
- Lint et format : Biome seul (`npm run check` corrige, `npm run lint` et `npm run format` en direct).
- Node : version de `.nvmrc`.
