import type { Metadata } from "next";
import VillagerTable from "@/components/VillagerTable";
import { metiers } from "@/lib/data/villageois";

export const metadata: Metadata = {
  title: "Échanges Villageois",
  description:
    "Les métiers les plus rentables et leurs meilleures transactions avec les villageois Minecraft.",
};

export default function VillageoisPage() {
  return (
    <div className="px-6 py-12 max-w-4xl mx-auto space-y-12">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-accent-400 text-sm font-mono tracking-widest uppercase">Commerce</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Échanges Villageois</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Les métiers les plus rentables et leurs meilleures transactions. Identifie les échanges{" "}
          <span className="text-brand-400 font-medium">rentables</span> en un coup d'œil.
        </p>
      </div>

      {/* Astuce */}
      <div className="rounded-lg border border-gold-800 bg-gold-950 px-4 py-3 text-gold-300 text-sm space-y-1">
        <p className="font-semibold">Astuce : Réinitialiser un villageois</p>
        <p>
          Casse et replace le bloc de métier du villageois pour réinitialiser ses échanges tant
          qu'il n'a pas été commercé. Utilise cette technique pour obtenir Mending chez le
          Bibliothécaire.
        </p>
      </div>

      {/* Liste des métiers */}
      <div className="space-y-6">
        {metiers.map((metier) => (
          <VillagerTable key={metier.id} metier={metier} />
        ))}
      </div>
    </div>
  );
}
