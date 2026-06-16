import type { Metadata } from "next";
import Badge from "@/components/Badge";
import type { Priority } from "@/lib/data/dragon";
import { combatPhases, enchantments, equipment, portalSteps, rewards } from "@/lib/data/dragon";

export const metadata: Metadata = {
  title: "Guide du Dragon de l'End",
  description:
    "Tout ce qu'il faut savoir pour préparer, atteindre et battre le Dragon de l'End en Minecraft.",
};

const priorityVariant: Record<Priority, "accent" | "brand" | "neutral"> = {
  indispensable: "accent",
  recommandé: "brand",
  optionnel: "neutral",
};

const priorityOrder: Priority[] = ["indispensable", "recommandé", "optionnel"];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-neutral-100 flex items-center gap-3">{children}</h2>
  );
}

function SectionDivider() {
  return <hr className="border-neutral-800" />;
}

export default function DragonPage() {
  const groupedEquipment = priorityOrder.map((priority) => ({
    priority,
    items: equipment.filter((e) => e.priority === priority),
  }));

  return (
    <div className="px-6 py-12 max-w-4xl mx-auto space-y-12">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Guide</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Dragon de l'End</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Équipement, stratégie et récompenses — tout ce qu'il faut pour vaincre le boss final de
          Minecraft.
        </p>
      </div>

      {/* ── Section 1 : Équipement ── */}
      <section className="space-y-6">
        <SectionTitle>
          <span aria-hidden>🎒</span> Équipement requis
        </SectionTitle>

        {groupedEquipment.map(({ priority, items }) => (
          <div key={priority} className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant={priorityVariant[priority]}>{priority}</Badge>
              <span className="text-neutral-600 text-sm font-mono">({items.length} objets)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <div
                  key={item.name}
                  className="flex gap-3 p-4 rounded-xl bg-neutral-900 border border-neutral-800"
                >
                  <span className="text-2xl shrink-0" aria-hidden>
                    {item.icon}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <p className="text-neutral-100 font-medium text-sm">{item.name}</p>
                    <p className="text-neutral-500 text-xs leading-relaxed">{item.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <SectionDivider />

      {/* ── Section 2 : Enchantements ── */}
      <section className="space-y-5">
        <SectionTitle>
          <span aria-hidden>✨</span> Enchantements suggérés
        </SectionTitle>

        <div className="space-y-4">
          {enchantments.map((entry) => (
            <div
              key={entry.item}
              className="rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-950">
                <span aria-hidden>{entry.icon}</span>
                <span className="text-neutral-200 font-semibold text-sm">{entry.item}</span>
              </div>
              <div className="divide-y divide-neutral-800">
                {entry.enchantments.map((ench) => (
                  <div key={ench.name} className="flex items-start justify-between gap-4 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="brand">{ench.name}</Badge>
                    </div>
                    <p className="text-neutral-500 text-xs text-right leading-relaxed max-w-xs">
                      {ench.effect}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ── Section 3 : Trouver & activer le portail ── */}
      <section className="space-y-5">
        <SectionTitle>
          <span aria-hidden>🟢</span> Trouver & activer le Portail de l'End
        </SectionTitle>

        <ol className="space-y-4">
          {portalSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              {/* Numéro */}
              <div className="shrink-0 w-8 h-8 rounded-full bg-brand-950 border border-brand-800 flex items-center justify-center text-brand-400 font-mono font-bold text-sm mt-0.5">
                {index + 1}
              </div>
              {/* Contenu */}
              <div className="space-y-2 pb-4 border-b border-neutral-800 flex-1 last:border-0">
                <p className="text-neutral-100 font-semibold">{step.title}</p>
                <p className="text-neutral-400 text-sm leading-relaxed">{step.description}</p>
                {step.tip && (
                  <div className="flex gap-2 p-3 rounded-lg bg-brand-950/50 border border-brand-900">
                    <span className="text-brand-400 text-xs font-mono shrink-0 mt-0.5">ASTUCE</span>
                    <p className="text-brand-300 text-xs leading-relaxed">{step.tip}</p>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <SectionDivider />

      {/* ── Section 4 : Combat ── */}
      <section className="space-y-5">
        <SectionTitle>
          <span aria-hidden>⚔️</span> Stratégie de combat
        </SectionTitle>

        <div className="space-y-4">
          {combatPhases.map((phase, index) => (
            <div
              key={phase.id}
              className="rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden"
            >
              {/* Header de la phase */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-800 bg-neutral-950">
                <div className="w-7 h-7 rounded-full bg-accent-950 border border-accent-800 flex items-center justify-center text-accent-400 font-mono font-bold text-xs shrink-0">
                  {index + 1}
                </div>
                <h3 className="text-neutral-100 font-semibold">{phase.title}</h3>
              </div>

              {/* Corps */}
              <div className="p-5 space-y-4">
                <p className="text-neutral-400 text-sm leading-relaxed">{phase.description}</p>

                <ul className="space-y-2">
                  {phase.steps.map((step) => (
                    <li key={step} className="flex gap-3 text-sm">
                      <span className="text-accent-500 shrink-0 mt-0.5">▸</span>
                      <span className="text-neutral-300 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>

                {phase.warning && (
                  <div className="flex gap-2 p-3 rounded-lg bg-red-950/40 border border-red-900/50">
                    <span className="text-red-400 text-xs font-mono shrink-0 mt-0.5">⚠ DANGER</span>
                    <p className="text-red-300 text-xs leading-relaxed">{phase.warning}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ── Section 5 : Récompenses ── */}
      <section className="space-y-5">
        <SectionTitle>
          <span aria-hidden>🏆</span> Récompenses
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {rewards.map((reward) => (
            <div
              key={reward.name}
              className="flex gap-4 p-5 rounded-xl bg-neutral-900 border border-neutral-800"
            >
              <span className="text-3xl shrink-0" aria-hidden>
                {reward.icon}
              </span>
              <div className="space-y-1">
                <p className="text-neutral-100 font-semibold text-sm">{reward.name}</p>
                <p className="text-neutral-500 text-xs leading-relaxed">{reward.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer discret */}
      <p className="text-neutral-700 text-xs text-center">
        Données Minecraft Java Edition 1.21+ — combat du Dragon de l'End
      </p>
    </div>
  );
}
