"use client";

import { useEffect, useState } from "react";
import Badge from "@/components/Badge";

type Lieu = {
  id: string;
  nom: string;
  x: string;
  y: string;
  z: string;
  note: string;
  createdAt: number;
};

const STORAGE_KEY = "minetools-coordonnees";

function loadLieux(): Lieu[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Lieu[]) : [];
  } catch {
    return [];
  }
}

function saveLieux(lieux: Lieu[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lieux));
}

const emptyForm: Omit<Lieu, "id" | "createdAt"> = {
  nom: "",
  x: "",
  y: "",
  z: "",
  note: "",
};

export default function CoordManager() {
  const [lieux, setLieux] = useState<Lieu[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Partial<typeof emptyForm>>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setLieux(loadLieux());
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<typeof emptyForm> = {};
    if (!form.nom.trim()) newErrors.nom = "Le nom est requis.";
    if (form.x === "" || Number.isNaN(Number(form.x))) newErrors.x = "X invalide.";
    if (form.y === "" || Number.isNaN(Number(form.y))) newErrors.y = "Y invalide.";
    if (form.z === "" || Number.isNaN(Number(form.z))) newErrors.z = "Z invalide.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = () => {
    if (!validate()) return;
    const nouveau: Lieu = {
      id: crypto.randomUUID(),
      ...form,
      createdAt: Date.now(),
    };
    const updated = [nouveau, ...lieux];
    setLieux(updated);
    saveLieux(updated);
    setForm(emptyForm);
    setErrors({});
  };

  const handleDelete = (id: string) => {
    const updated = lieux.filter((l) => l.id !== id);
    setLieux(updated);
    saveLieux(updated);
    setDeleteId(null);
  };

  return (
    <div className="space-y-8">
      {/* Formulaire */}
      <div className="rounded-[--radius-card] p-5 space-y-4 bg-[var(--color-surface)] [box-shadow:var(--shadow-card)]">
        <h2 className="text-neutral-200 font-semibold text-lg">Ajouter un lieu</h2>

        <div className="space-y-3">
          {/* Nom */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-sm font-medium" htmlFor="coord-nom">
              Nom du lieu
            </label>
            <input
              id="coord-nom"
              type="text"
              value={form.nom}
              onChange={(e) => setForm((prev) => ({ ...prev, nom: e.target.value }))}
              placeholder="Ex: Base principale, Mine de diamants…"
              className="w-full px-3 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
            />
            {errors.nom && <p className="text-red-400 text-xs">{errors.nom}</p>}
          </div>

          {/* Coordonnées */}
          <div className="grid grid-cols-3 gap-3">
            {(["x", "y", "z"] as const).map((axis) => (
              <div key={axis} className="space-y-1">
                <label
                  className="text-neutral-400 text-sm font-medium uppercase tracking-wide"
                  htmlFor={`coord-${axis}`}
                >
                  {axis.toUpperCase()}
                </label>
                <input
                  id={`coord-${axis}`}
                  type="number"
                  value={form[axis]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [axis]: e.target.value }))}
                  placeholder="0"
                  className="w-full px-3 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 font-mono text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
                />
                {errors[axis] && <p className="text-red-400 text-xs">{errors[axis]}</p>}
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-sm font-medium" htmlFor="coord-note">
              Note <span className="text-neutral-600">(optionnel)</span>
            </label>
            <input
              id="coord-note"
              type="text"
              value={form.note}
              onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
              placeholder="Ex: Veine de diamants non minée, portail Nether…"
              className="w-full px-3 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          + Ajouter le lieu
        </button>
      </div>

      {/* Liste */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-neutral-200 font-semibold text-lg">Mes lieux sauvegardés</h2>
          {lieux.length > 0 && (
            <Badge variant="neutral">
              {lieux.length} lieu{lieux.length > 1 ? "x" : ""}
            </Badge>
          )}
        </div>

        {lieux.length === 0 ? (
          <div className="rounded-[--radius-card] p-8 text-center bg-[var(--color-surface)] [box-shadow:var(--shadow-card)]">
            <p className="text-neutral-500 text-4xl mb-3" aria-hidden>
              📍
            </p>
            <p className="text-neutral-400 text-sm">Aucun lieu sauvegardé pour l'instant.</p>
            <p className="text-neutral-600 text-xs mt-1">
              Tes lieux sont stockés localement dans ton navigateur.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {lieux.map((lieu) => (
              <div
                key={lieu.id}
                className="rounded-[--radius-card] p-4 bg-[var(--color-surface)] [box-shadow:var(--shadow-card)] flex items-start gap-4"
              >
                <span className="text-xl mt-0.5 shrink-0" aria-hidden>
                  📍
                </span>
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-neutral-100 font-semibold truncate">{lieu.nom}</p>
                  <p className="text-brand-400 font-mono text-sm">
                    X: {lieu.x} / Y: {lieu.y} / Z: {lieu.z}
                  </p>
                  {lieu.note && <p className="text-neutral-500 text-xs truncate">{lieu.note}</p>}
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  {deleteId === lieu.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDelete(lieu.id)}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-red-900 border border-red-700 text-red-300 hover:bg-red-800 transition-colors cursor-pointer"
                      >
                        Confirmer
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(null)}
                        className="px-2.5 py-1 rounded-md text-xs font-medium border border-neutral-700 text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
                      >
                        Annuler
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteId(lieu.id)}
                      className="px-2.5 py-1 rounded-md text-xs font-medium border border-neutral-700 text-neutral-500 hover:border-red-700 hover:text-red-400 transition-colors cursor-pointer"
                      aria-label={`Supprimer ${lieu.nom}`}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
