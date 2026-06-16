import type { Metadata } from "next";
import Badge from "@/components/Badge";
import type { EnchantTier, GearCategory } from "@/lib/data/equipement";
import { gear } from "@/lib/data/equipement";

export const metadata: Metadata = {
  title: "Guide de l'Équipement",
  description:
    "Meilleurs enchantements pour armures, armes et outils de récolte en Minecraft Java Edition.",
};

const tierVariant: Record<EnchantTier, "accent" | "brand" | "neutral"> = {
  essentiel: "accent",
  recommandé: "brand",
  situationnel: "neutral",
};

const categories: { id: GearCategory; label: string; icon: string; description: string }[] = [
  {
    id: "armure",
    label: "Armure",
    icon: "🛡️",
    description: "Protection maximale pièce par pièce — casque, plastron, jambières et bottes.",
  },
  {
    id: "arme",
    label: "Armes",
    icon: "⚔️",
    description: "Épée et arc avec les enchantements offensifs et utilitaires.",
  },
  {
    id: "outil",
    label: "Outils de récolte",
    icon: "⛏️",
    description: "Pioche, pelle, hache, houe, cisailles et canne à pêche — le kit complet.",
  },
];

export default function EquipementPage() {
  return (
    <div className="px-6 py-12 max-w-4xl mx-auto space-y-16">
      {/* En-tête */}
      <div className="space-y-3">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Guide</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Guide de l'Équipement</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Meilleurs enchantements pour chaque pièce d'armure, arme et outil de récolte. Tous en
          nétherite — le tier optimal.
        </p>

        {/* Légende des tiers */}
        <div className="flex flex-wrap gap-3 pt-2">
          {(["essentiel", "recommandé", "situationnel"] as EnchantTier[]).map((tier) => (
            <span key={tier} className="flex items-center gap-1.5 text-xs text-neutral-500">
              <Badge variant={tierVariant[tier]}>{tier}</Badge>
            </span>
          ))}
        </div>
      </div>

      {/* Sections par catégorie */}
      {categories.map((cat) => {
        const items = gear.filter((g) => g.category === cat.id);
        return (
          <section key={cat.id} className="space-y-6">
            {/* Titre de section */}
            <div className="space-y-1 border-b border-neutral-800 pb-4">
              <h2 className="text-2xl font-bold text-neutral-100 flex items-center gap-3">
                <span aria-hidden>{cat.icon}</span>
                {cat.label}
              </h2>
              <p className="text-neutral-500 text-sm">{cat.description}</p>
            </div>

            {/* Items */}
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden"
                >
                  {/* Header de l'item */}
                  <div className="flex items-center justify-between gap-4 px-5 py-4 bg-neutral-950 border-b border-neutral-800">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden>
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-neutral-100 font-bold">{item.name}</p>
                        <p className="text-neutral-600 text-xs font-mono">{item.slot}</p>
                      </div>
                    </div>
                    <span className="text-neutral-700 text-xs font-mono">
                      {item.enchants.length} enchantements
                    </span>
                  </div>

                  {/* Liste des enchantements */}
                  <div className="divide-y divide-neutral-800/60">
                    {item.enchants.map((ench) => (
                      <div key={ench.name} className="flex items-start gap-4 px-5 py-3.5">
                        {/* Badge tier + nom */}
                        <div className="flex items-start gap-2 min-w-[220px]">
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant={tierVariant[ench.tier]}>{ench.tier}</Badge>
                              <span className="text-neutral-200 text-sm font-semibold">
                                {ench.name}
                              </span>
                              <span className="text-neutral-600 font-mono text-xs">
                                max {ench.maxLevel}
                              </span>
                            </div>
                            {ench.incompatibleWith && (
                              <p className="text-red-500/80 text-xs font-mono">
                                ✗ incompatible avec {ench.incompatibleWith.join(", ")}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Effet */}
                        <p className="text-neutral-500 text-xs leading-relaxed flex-1">
                          {ench.effect}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Note optionnelle */}
                  {item.note && (
                    <div className="mx-5 my-3 flex gap-2 p-3 rounded-lg bg-brand-950/50 border border-brand-900">
                      <span className="text-brand-400 text-xs font-mono shrink-0 mt-0.5">NOTE</span>
                      <p className="text-brand-300 text-xs leading-relaxed">{item.note}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* Footer discret */}
      <p className="text-neutral-700 text-xs text-center">
        Données Minecraft Java Edition 1.21+ — enchantements via table ou enclume
      </p>
    </div>
  );
}
