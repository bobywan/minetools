import Badge from "@/components/Badge";
import type { Minerai, Rarity } from "@/lib/data/minerais";

type MineraiCardProps = {
  minerai: Minerai;
};

const rarityVariant: Record<Rarity, "brand" | "accent" | "gold" | "neutral"> = {
  commun: "neutral",
  "peu commun": "brand",
  rare: "accent",
  épique: "gold",
};

const dimensionLabel: Record<Minerai["dimension"], string> = {
  overworld: "Overworld",
  nether: "Nether",
  end: "End",
};

export default function MineraiCard({ minerai }: MineraiCardProps) {
  const variant = rarityVariant[minerai.rarete];

  return (
    <article className="rounded-[--radius-card] p-5 flex flex-col gap-4 bg-[var(--color-surface)] transition-all duration-200 hover:[box-shadow:var(--shadow-card-brand)] [box-shadow:var(--shadow-card)]">
      {/* En-tête */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden>
            {minerai.icon}
          </span>
          <div>
            <p className="text-neutral-50 font-semibold text-lg leading-tight">{minerai.nom}</p>
            <p className="text-neutral-500 text-xs mt-0.5">{dimensionLabel[minerai.dimension]}</p>
          </div>
        </div>
        <Badge variant={variant}>{minerai.rarete}</Badge>
      </div>

      {/* Couches */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-neutral-400">Couche optimale</span>
          <span className="font-mono font-bold text-brand-400">Y {minerai.yOptimal}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-neutral-400">Plage de génération</span>
          <span className="font-mono text-neutral-200">
            Y {minerai.yMin} → {minerai.yMax}
          </span>
        </div>

        {/* Barre de visualisation */}
        <div className="mt-1">
          <div className="h-1.5 rounded-full bg-neutral-800 relative overflow-hidden">
            <div
              className="absolute h-full rounded-full bg-brand-600"
              style={{
                left: `${((minerai.yMin + 64) / (320 + 64)) * 100}%`,
                width: `${((minerai.yMax - minerai.yMin) / (320 + 64)) * 100}%`,
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-neutral-600 font-mono mt-0.5">
            <span>Y -64</span>
            <span>Y 320</span>
          </div>
        </div>
      </div>

      {/* Outil requis */}
      <div className="flex items-center justify-between">
        <span className="text-neutral-400 text-sm">Outil requis</span>
        <Badge variant="accent">{minerai.outilLabel}</Badge>
      </div>

      {/* Biomes spécifiques */}
      {minerai.biomes && minerai.biomes.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-neutral-400 text-sm">Biomes</span>
          {minerai.biomes.map((biome) => (
            <Badge key={biome} variant="brand">
              {biome}
            </Badge>
          ))}
        </div>
      )}

      {/* Note */}
      <p className="text-neutral-500 text-xs leading-relaxed border-t border-neutral-800 pt-3">
        {minerai.notes}
      </p>
    </article>
  );
}
