import Badge from "@/components/Badge";
import type { Metier } from "@/lib/data/villageois";

type VillagerTableProps = {
  metier: Metier;
};

export default function VillagerTable({ metier }: VillagerTableProps) {
  return (
    <article className="rounded-[--radius-card] overflow-hidden bg-[var(--color-surface)] [box-shadow:var(--shadow-card)]">
      {/* En-tête du métier */}
      <div className="px-5 py-4 border-b border-neutral-800 flex items-start gap-3">
        <span className="text-3xl shrink-0" aria-hidden>
          {metier.icon}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-neutral-50 font-bold text-xl">{metier.nom}</h2>
            <Badge variant="neutral">
              <span aria-hidden>{metier.blocIcon}</span> {metier.bloc}
            </Badge>
          </div>
          <p className="text-neutral-400 text-sm mt-1">{metier.description}</p>
        </div>
      </div>

      {/* Tableau des échanges */}
      <div className="divide-y divide-neutral-800">
        {metier.echanges.map((echange) => (
          <div
            key={`${metier.id}-${echange.vend}-${echange.contre}`}
            className={`px-5 py-3.5 flex items-center gap-3 ${echange.rentable ? "hover:bg-brand-950/30" : "hover:bg-neutral-800/30"} transition-colors`}
          >
            {/* Ce que le joueur donne */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="text-lg shrink-0" aria-hidden>
                {echange.vendIcon}
              </span>
              <span className="text-neutral-300 text-sm truncate">{echange.vend}</span>
            </div>

            {/* Flèche */}
            <span className="text-neutral-600 shrink-0" aria-hidden>
              →
            </span>

            {/* Ce que le joueur reçoit */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="text-lg shrink-0" aria-hidden>
                {echange.contreIcon}
              </span>
              <span className="text-neutral-200 text-sm font-medium truncate">
                {echange.contre}
              </span>
            </div>

            {/* Badge rentable */}
            <div className="shrink-0">
              {echange.rentable ? (
                <Badge variant="brand">Rentable</Badge>
              ) : (
                <Badge variant="neutral">Standard</Badge>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Notes */}
      {metier.echanges.some((e) => e.note) && (
        <div className="px-5 py-3 border-t border-neutral-800 space-y-1.5">
          <p className="text-neutral-600 text-xs font-medium uppercase tracking-wide">Notes</p>
          {metier.echanges
            .filter((e) => e.note)
            .map((e) => (
              <p key={`note-${e.vend}-${e.contre}`} className="text-neutral-500 text-xs">
                <span className="text-neutral-400">{e.contre} :</span> {e.note}
              </p>
            ))}
        </div>
      )}
    </article>
  );
}
