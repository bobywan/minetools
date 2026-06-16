import type { Metadata } from "next";
import PotionCard from "@/components/PotionCard";
import { potions } from "@/lib/data/potions";

export const metadata: Metadata = {
  title: "Grimoire d'Alchimie",
  description: "Recettes complètes de potions Minecraft avec les ingrédients dans l'ordre.",
};

const categories = [
  { id: "positif" as const, label: "Potions positives", icon: "✨" },
  { id: "negatif" as const, label: "Potions négatives", icon: "☠️" },
];

export default function PotionsPage() {
  return (
    <div className="px-6 py-12 max-w-3xl mx-auto space-y-12">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Alchimie</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Grimoire d'Alchimie</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Clique sur une potion pour afficher ses ingrédients dans l'ordre de fabrication.
        </p>
      </div>

      {/* Rappel du support de brassage */}
      <div className="rounded-lg border border-brand-800 bg-brand-950 px-4 py-3 text-brand-300 text-sm space-y-1">
        <p className="font-semibold">Base commune à toutes les potions</p>
        <p>
          Bouteille en verre remplie d'eau →{" "}
          <span className="font-mono text-brand-200">Verrue du Nether</span> → Potion Bizarre →
          ajouter l'ingrédient secondaire.
        </p>
      </div>

      {/* Sections par catégorie */}
      {categories.map((cat) => {
        const items = potions.filter((p) => p.effet === cat.id);
        return (
          <section key={cat.id} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden>
                {cat.icon}
              </span>
              <h2 className="text-xl font-semibold text-neutral-200">{cat.label}</h2>
              <span className="text-neutral-600 text-sm font-mono">({items.length})</span>
            </div>
            <div className="space-y-2">
              {items.map((potion) => (
                <PotionCard key={potion.id} potion={potion} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
