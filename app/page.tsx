import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Minetools — Outils pour Minecraft",
  description: "Retrouve tous tes outils Minecraft en un seul endroit.",
};

const tools = [
  {
    href: "/minerais",
    icon: "⛏️",
    title: "Guide des Minerais",
    description: "Couches optimales, biomes et outils requis pour chaque minerai.",
    accent: "brand",
  },
  {
    href: "/dragon",
    icon: "🐉",
    title: "Guide du Dragon de l'End",
    description: "Équipement, stratégie de combat et récompenses pour vaincre le boss final.",
    accent: "accent",
  },
  {
    href: "/equipement",
    icon: "🛡️",
    title: "Guide de l'Équipement",
    description:
      "Meilleurs enchantements pour armures, armes et outils — le kit complet nétherite.",
    accent: "gold",
  },
  {
    href: "/portail",
    icon: "🟪",
    title: "Portail du Nether",
    description: "Convertis instantanément tes coordonnées Overworld ↔ Nether.",
    accent: "accent",
  },
  {
    href: "/potions",
    icon: "🧪",
    title: "Grimoire d'Alchimie",
    description: "Recettes de potions complètes avec les ingrédients dans l'ordre.",
    accent: "brand",
  },
  {
    href: "/coordonnees",
    icon: "📍",
    title: "Registre des Coords",
    description: "Sauvegarde tes lieux importants, stockés en local dans ton navigateur.",
    accent: "gold",
  },
  {
    href: "/villageois",
    icon: "🧑‍🌾",
    title: "Échanges Villageois",
    description: "Les métiers les plus rentables et leurs meilleures transactions.",
    accent: "accent",
  },
] as const;

type AccentKey = "brand" | "accent" | "gold";

const accentStyles: Record<AccentKey, { shadow: string; title: string; icon: string }> = {
  brand: {
    shadow: "hover:[box-shadow:var(--shadow-card-brand)]",
    title: "text-brand-400",
    icon: "group-hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]",
  },
  accent: {
    shadow: "hover:[box-shadow:var(--shadow-card-accent)]",
    title: "text-accent-400",
    icon: "group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]",
  },
  gold: {
    shadow: "hover:[box-shadow:0_0_0_1px_var(--color-gold-800),0_0_20px_0_rgba(234,179,8,0.08)]",
    title: "text-gold-400",
    icon: "group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]",
  },
};

export default function HomePage() {
  return (
    <div className="px-6 py-12 max-w-5xl mx-auto space-y-12">
      {/* Hero */}
      <div className="space-y-3">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Bienvenue sur</p>
        <h1 className="text-5xl font-bold tracking-tight text-neutral-50">
          Mine<span className="text-brand-400">tools</span>
        </h1>
        <p className="text-neutral-400 text-xl max-w-xl">
          Tous tes outils d'aide Minecraft réunis en un seul endroit, sans pub, sans inscription.
        </p>
      </div>

      {/* Grille des outils */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => {
          const styles = accentStyles[tool.accent as AccentKey];
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className={`group rounded-[--radius-card] p-5 flex flex-col gap-4 transition-all duration-200 [box-shadow:var(--shadow-card)] bg-[var(--color-surface)] ${styles.shadow}`}
            >
              <span className={`text-4xl transition-all duration-200 ${styles.icon}`} aria-hidden>
                {tool.icon}
              </span>
              <div className="space-y-1.5">
                <p className={`font-semibold text-lg ${styles.title}`}>{tool.title}</p>
                <p className="text-neutral-400 text-sm leading-relaxed">{tool.description}</p>
              </div>
              <span
                className={`text-sm font-medium mt-auto ${styles.title} flex items-center gap-1`}
              >
                Ouvrir <span aria-hidden>→</span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Footer discret */}
      <p className="text-neutral-700 text-xs text-center">
        Minetools — données Minecraft Java Edition 1.21+
      </p>
    </div>
  );
}
