import type { Metadata } from "next";
import Badge from "@/components/Badge";

export const metadata: Metadata = {
  title: "Design System — Minetools",
  description: "Référence des tokens et des motifs d'interface Minetools.",
};

const palette: {
  group: string;
  variant: "brand" | "accent" | "gold" | "neutral";
  shades: { name: string; bg: string; label: string }[];
}[] = [
  {
    group: "Brand — Émeraude",
    variant: "brand",
    shades: [
      { name: "brand-50", bg: "bg-brand-50", label: "#f0fdf4" },
      { name: "brand-100", bg: "bg-brand-100", label: "#dcfce7" },
      { name: "brand-200", bg: "bg-brand-200", label: "#bbf7d0" },
      { name: "brand-300", bg: "bg-brand-300", label: "#86efac" },
      { name: "brand-400", bg: "bg-brand-400", label: "#4ade80" },
      { name: "brand-500", bg: "bg-brand-500", label: "#22c55e" },
      { name: "brand-600", bg: "bg-brand-600", label: "#16a34a" },
      { name: "brand-700", bg: "bg-brand-700", label: "#15803d" },
      { name: "brand-800", bg: "bg-brand-800", label: "#166534" },
      { name: "brand-900", bg: "bg-brand-900", label: "#14532d" },
      { name: "brand-950", bg: "bg-brand-950", label: "#052e16" },
    ],
  },
  {
    group: "Accent — Diamant",
    variant: "accent",
    shades: [
      { name: "accent-50", bg: "bg-accent-50", label: "#ecfeff" },
      { name: "accent-100", bg: "bg-accent-100", label: "#cffafe" },
      { name: "accent-200", bg: "bg-accent-200", label: "#a5f3fc" },
      { name: "accent-300", bg: "bg-accent-300", label: "#67e8f9" },
      { name: "accent-400", bg: "bg-accent-400", label: "#22d3ee" },
      { name: "accent-500", bg: "bg-accent-500", label: "#06b6d4" },
      { name: "accent-600", bg: "bg-accent-600", label: "#0891b2" },
      { name: "accent-700", bg: "bg-accent-700", label: "#0e7490" },
      { name: "accent-800", bg: "bg-accent-800", label: "#155e75" },
      { name: "accent-900", bg: "bg-accent-900", label: "#164e63" },
      { name: "accent-950", bg: "bg-accent-950", label: "#083344" },
    ],
  },
  {
    group: "Gold — Or",
    variant: "gold",
    shades: [
      { name: "gold-50", bg: "bg-gold-50", label: "#fefce8" },
      { name: "gold-100", bg: "bg-gold-100", label: "#fef9c3" },
      { name: "gold-200", bg: "bg-gold-200", label: "#fef08a" },
      { name: "gold-300", bg: "bg-gold-300", label: "#fde047" },
      { name: "gold-400", bg: "bg-gold-400", label: "#facc15" },
      { name: "gold-500", bg: "bg-gold-500", label: "#eab308" },
      { name: "gold-600", bg: "bg-gold-600", label: "#ca8a04" },
      { name: "gold-700", bg: "bg-gold-700", label: "#a16207" },
      { name: "gold-800", bg: "bg-gold-800", label: "#854d0e" },
      { name: "gold-900", bg: "bg-gold-900", label: "#713f12" },
      { name: "gold-950", bg: "bg-gold-950", label: "#422006" },
    ],
  },
  {
    group: "Neutral — Pierre / Obsidienne",
    variant: "neutral",
    shades: [
      { name: "neutral-50", bg: "bg-neutral-50", label: "#f8fafc" },
      { name: "neutral-100", bg: "bg-neutral-100", label: "#f1f5f9" },
      { name: "neutral-200", bg: "bg-neutral-200", label: "#e2e8f0" },
      { name: "neutral-300", bg: "bg-neutral-300", label: "#cbd5e1" },
      { name: "neutral-400", bg: "bg-neutral-400", label: "#94a3b8" },
      { name: "neutral-500", bg: "bg-neutral-500", label: "#64748b" },
      { name: "neutral-600", bg: "bg-neutral-600", label: "#475569" },
      { name: "neutral-700", bg: "bg-neutral-700", label: "#334155" },
      { name: "neutral-800", bg: "bg-neutral-800", label: "#1e293b" },
      { name: "neutral-900", bg: "bg-neutral-900", label: "#0f172a" },
      { name: "neutral-950", bg: "bg-neutral-950", label: "#080c14" },
    ],
  },
];

export default function DesignPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Minetools</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Design System</h1>
        <p className="text-neutral-400 text-lg">Référence des tokens et des motifs d'interface.</p>
      </div>

      {/* Principes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-neutral-50">Principes</h2>
        <ul className="space-y-2 text-neutral-300 list-disc list-inside">
          <li>
            Utiliser uniquement les tokens sémantiques{" "}
            <code className="text-brand-400 bg-brand-950 px-1.5 py-0.5 rounded text-sm">
              brand-*
            </code>
            ,{" "}
            <code className="text-accent-400 bg-accent-950 px-1.5 py-0.5 rounded text-sm">
              accent-*
            </code>
            ,{" "}
            <code className="text-gold-400 bg-gold-950 px-1.5 py-0.5 rounded text-sm">gold-*</code>,{" "}
            <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-sm">
              neutral-*
            </code>{" "}
            — jamais de palettes Tailwind brutes.
          </li>
          <li>Pas de couleurs hex codées en dur dans le JSX ou le CSS applicatif.</li>
          <li>
            Utiliser{" "}
            <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-sm">
              font-mono
            </code>{" "}
            pour les coordonnées et valeurs numériques.
          </li>
          <li>
            Server Components par défaut,{" "}
            <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-sm">
              "use client"
            </code>{" "}
            uniquement si interactivité réelle.
          </li>
        </ul>
      </section>

      {/* Couleurs */}
      <section className="space-y-10">
        <h2 className="text-2xl font-bold text-neutral-50">Couleurs</h2>
        {palette.map((group) => (
          <div key={group.group} className="space-y-3">
            <h3 className="text-base font-semibold text-neutral-300">{group.group}</h3>
            <div className="grid grid-cols-11 gap-1.5">
              {group.shades.map((shade) => (
                <div key={shade.name} className="space-y-1.5">
                  <div
                    className={`${shade.bg} rounded-md aspect-square w-full border border-neutral-800`}
                    title={shade.label}
                  />
                  <p className="text-neutral-500 text-[10px] font-mono leading-tight">
                    {shade.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Tokens de surface */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-neutral-50">Surfaces</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div
            className="rounded-[--radius-card] p-5 space-y-1"
            style={{ boxShadow: "var(--shadow-card)", background: "var(--color-surface)" }}
          >
            <p className="text-neutral-200 font-semibold">surface</p>
            <p className="text-neutral-500 text-sm font-mono">--color-surface · shadow-card</p>
            <p className="text-neutral-400 text-sm mt-2">Carte standard, panneaux, sections.</p>
          </div>
          <div
            className="rounded-[--radius-card] p-5 space-y-1"
            style={{ boxShadow: "var(--shadow-card-brand)", background: "var(--color-surface)" }}
          >
            <p className="text-brand-400 font-semibold">surface — brand glow</p>
            <p className="text-neutral-500 text-sm font-mono">shadow-card-brand</p>
            <p className="text-neutral-400 text-sm mt-2">Carte mise en avant, élément actif.</p>
          </div>
          <div
            className="rounded-[--radius-card] p-5 space-y-1"
            style={{ boxShadow: "var(--shadow-card-accent)", background: "var(--color-surface)" }}
          >
            <p className="text-accent-400 font-semibold">surface — accent glow</p>
            <p className="text-neutral-500 text-sm font-mono">shadow-card-accent</p>
            <p className="text-neutral-400 text-sm mt-2">Carte diamant, outil de calcul.</p>
          </div>
          <div className="rounded-[--radius-card] p-5 space-y-1 bg-neutral-800 border border-neutral-700">
            <p className="text-neutral-200 font-semibold">surface-elevated</p>
            <p className="text-neutral-500 text-sm font-mono">
              bg-neutral-800 · border-neutral-700
            </p>
            <p className="text-neutral-400 text-sm mt-2">Hover, formulaire actif, dropdown.</p>
          </div>
        </div>
      </section>

      {/* Typographie */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-50">Typographie</h2>
        <div className="space-y-4 divide-y divide-neutral-800">
          {[
            {
              label: "text-4xl — Hero / Titre page",
              cls: "text-4xl font-bold",
              demo: "Guide des Minerais",
            },
            {
              label: "text-3xl — Titre section",
              cls: "text-3xl font-bold",
              demo: "Grimoire d'Alchimie",
            },
            {
              label: "text-2xl — Sous-titre",
              cls: "text-2xl font-semibold",
              demo: "Portail du Nether",
            },
            { label: "text-xl — Titre carte", cls: "text-xl font-semibold", demo: "Diamant" },
            {
              label: "text-base — Corps principal",
              cls: "text-base text-neutral-300",
              demo: "Minerai rare trouvé entre Y -58 et Y 12.",
            },
            {
              label: "text-sm — Métadonnées, labels",
              cls: "text-sm text-neutral-400",
              demo: "Couche optimale : Y -58",
            },
            {
              label: "text-xs — Badges, légendes",
              cls: "text-xs text-neutral-500",
              demo: "Outil : Pioche en fer",
            },
            {
              label: "font-mono — Coordonnées, valeurs",
              cls: "text-base font-mono text-brand-400",
              demo: "X: 128 / Y: -58 / Z: -256",
            },
          ].map((item) => (
            <div key={item.label} className="pt-4 flex flex-col gap-1">
              <p className="text-neutral-500 text-xs font-mono">{item.label}</p>
              <p className={item.cls}>{item.demo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-neutral-50">Badges</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-neutral-500 text-sm font-mono">Biome / Brand</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="brand">Forêt</Badge>
              <Badge variant="brand">Plaines</Badge>
              <Badge variant="brand">Désert</Badge>
              <Badge variant="brand">Nether</Badge>
              <Badge variant="brand">End</Badge>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-neutral-500 text-sm font-mono">Outil / Accent</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">Pioche en bois</Badge>
              <Badge variant="accent">Pioche en pierre</Badge>
              <Badge variant="accent">Pioche en fer</Badge>
              <Badge variant="accent">Pioche en diamant</Badge>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-neutral-500 text-sm font-mono">Rareté / Gold</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="gold">Commun</Badge>
              <Badge variant="gold">Rare</Badge>
              <Badge variant="gold">Épique</Badge>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-neutral-500 text-sm font-mono">Neutre / Métier</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="neutral">Flécheur</Badge>
              <Badge variant="neutral">Armurier</Badge>
              <Badge variant="neutral">Cartographe</Badge>
              <Badge variant="neutral">Prêtre</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Exemple de carte */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-neutral-50">Exemple de carte — MineraiCard</h2>
        <div
          className="rounded-[--radius-card] p-5 space-y-4 max-w-sm"
          style={{ boxShadow: "var(--shadow-card-brand)", background: "var(--color-surface)" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden>
                💎
              </span>
              <div>
                <p className="text-neutral-50 font-semibold text-lg">Diamant</p>
                <p className="text-neutral-400 text-sm">Minerai épique</p>
              </div>
            </div>
            <Badge variant="brand">Rare</Badge>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-400">Couche optimale</span>
              <span className="text-brand-400 font-mono font-semibold">Y -58</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Plage de génération</span>
              <span className="text-neutral-200 font-mono">Y -64 → Y 16</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-neutral-400">Outil requis</span>
              <Badge variant="accent">Pioche en fer</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-neutral-50">Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Action principale
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-accent-700 hover:bg-accent-600 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Action secondaire
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-lg border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-neutral-100 font-semibold text-sm transition-colors cursor-pointer"
          >
            Action fantôme
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-gold-700 hover:bg-gold-600 text-neutral-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            Action or
          </button>
        </div>
      </section>
    </main>
  );
}
