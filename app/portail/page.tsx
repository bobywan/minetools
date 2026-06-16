import type { Metadata } from "next";
import PortalCalculator from "@/components/PortalCalculator";

export const metadata: Metadata = {
  title: "Portail du Nether",
  description: "Convertis tes coordonnées Overworld ↔ Nether instantanément.",
};

export default function PortailPage() {
  return (
    <div className="px-6 py-12 max-w-3xl mx-auto space-y-10">
      {/* En-tête */}
      <div className="space-y-2">
        <p className="text-accent-400 text-sm font-mono tracking-widest uppercase">Calculateur</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Portail du Nether</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Convertis tes coordonnées Overworld ↔ Nether. Tape d'un côté, lis le résultat de l'autre.
        </p>
      </div>

      <PortalCalculator />

      {/* Aide complémentaire */}
      <section className="rounded-[--radius-card] p-5 bg-[var(--color-surface)] [box-shadow:var(--shadow-card)] space-y-3">
        <h2 className="text-neutral-200 font-semibold">Comment ça marche ?</h2>
        <ul className="space-y-2 text-sm text-neutral-400 list-disc list-inside">
          <li>Le Nether est 8 fois plus "compressé" que l'Overworld.</li>
          <li>
            <span className="font-mono text-neutral-300">Overworld → Nether :</span> divise X et Z
            par 8.
          </li>
          <li>
            <span className="font-mono text-neutral-300">Nether → Overworld :</span> multiplie X et
            Z par 8.
          </li>
          <li>
            La coordonnée Y n'est pas convertie — elle reste indépendante entre les dimensions.
          </li>
          <li>
            Pour un portail aligné, place-le aux coordonnées Nether correspondantes à la même
            hauteur.
          </li>
        </ul>
      </section>
    </div>
  );
}
