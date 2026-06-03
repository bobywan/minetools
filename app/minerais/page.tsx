import type { Metadata } from "next";
import MineraiCard from "@/components/MineraiCard";
import { minerais } from "@/lib/data/minerais";

export const metadata: Metadata = {
  title: "Guide des Minerais",
  description: "Couches optimales, biomes et outils requis pour chaque minerai Minecraft.",
};

const dimensions = [
  { id: "overworld" as const, label: "Overworld", icon: "🌍" },
  { id: "nether" as const, label: "Nether", icon: "🔥" },
];

export default function MineraisPage() {
  return (
    <div className="px-6 py-12 max-w-5xl mx-auto space-y-12">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Guide</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Guide des Minerais</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Couches optimales, biomes spécifiques et outils requis pour chaque minerai.
        </p>
      </div>

      {/* Sections par dimension */}
      {dimensions.map((dim) => {
        const items = minerais.filter((m) => m.dimension === dim.id);
        return (
          <section key={dim.id} className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden>{dim.icon}</span>
              <h2 className="text-xl font-semibold text-neutral-200">{dim.label}</h2>
              <span className="text-neutral-600 text-sm font-mono">({items.length} minerais)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((minerai) => (
                <MineraiCard key={minerai.id} minerai={minerai} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
