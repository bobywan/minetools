"use client";

import { useState } from "react";
import Badge from "@/components/Badge";
import type { Potion, PotionEffect } from "@/lib/data/potions";

type PotionCardProps = {
  potion: Potion;
};

const effectVariant: Record<PotionEffect, "brand" | "accent" | "gold" | "neutral"> = {
  positif: "brand",
  negatif: "neutral",
  neutre: "accent",
};

const effectLabel: Record<PotionEffect, string> = {
  positif: "Positif",
  negatif: "Négatif",
  neutre: "Neutre",
};

export default function PotionCard({ potion }: PotionCardProps) {
  const [open, setOpen] = useState(false);
  const variant = effectVariant[potion.effet];

  return (
    <article
      className={`rounded-[--radius-card] bg-[var(--color-surface)] transition-all duration-200 overflow-hidden ${
        open
          ? "[box-shadow:var(--shadow-card-brand)]"
          : "[box-shadow:var(--shadow-card)] hover:[box-shadow:var(--shadow-card-brand)]"
      }`}
    >
      {/* En-tête cliquable */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full text-left p-5 flex items-center gap-3 cursor-pointer"
        aria-expanded={open}
      >
        <span className="text-3xl shrink-0" aria-hidden>{potion.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-neutral-50 font-semibold truncate">{potion.nom}</p>
          <p className="text-neutral-500 text-sm truncate">{potion.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={variant}>{effectLabel[potion.effet]}</Badge>
          <span
            className={`text-neutral-500 text-sm transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            aria-hidden
          >
            ▾
          </span>
        </div>
      </button>

      {/* Détails dépliables */}
      {open && (
        <div className="px-5 pb-5 space-y-4 border-t border-neutral-800 pt-4">
          {/* Informations */}
          <div className="flex flex-wrap gap-3 text-sm">
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500">Durée</span>
              <span className="font-mono text-neutral-200 font-medium">{potion.duree}</span>
            </div>
            {potion.prolongeable && (
              <Badge variant="neutral">Prolongeable</Badge>
            )}
            {potion.amplifiable && (
              <Badge variant="accent">Amplifiable II</Badge>
            )}
          </div>

          {/* Recette */}
          <div className="space-y-2">
            <p className="text-neutral-400 text-sm font-medium">Recette de fabrication</p>
            <ol className="space-y-2">
              {potion.ingredients.map((ing, index) => (
                <li key={`${potion.id}-${ing.nom}`} className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-500 text-xs font-mono shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-xl" aria-hidden>{ing.icon}</span>
                  <span className="text-neutral-200 text-sm">{ing.nom}</span>
                  {index < potion.ingredients.length - 1 && (
                    <span className="text-neutral-600 text-xs ml-auto">↓</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </article>
  );
}
