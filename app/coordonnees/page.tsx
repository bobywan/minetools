import type { Metadata } from "next";
import CoordManager from "@/components/CoordManager";

export const metadata: Metadata = {
  title: "Registre des Coordonnées",
  description: "Sauvegarde tes lieux importants Minecraft, stockés en local dans ton navigateur.",
};

export default function CoordonneesPage() {
  return (
    <div className="px-6 py-12 max-w-3xl mx-auto space-y-10">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-gold-400 text-sm font-mono tracking-widest uppercase">Registre</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">
          Registre des Coordonnées
        </h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Sauvegarde tes lieux importants. Les données sont stockées localement dans ton navigateur —
          rien n'est envoyé sur un serveur.
        </p>
      </div>

      <CoordManager />
    </div>
  );
}
