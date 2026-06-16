"use client";

import { useState } from "react";

type Coords = { x: string; z: string };

function toNumber(val: string): number {
  const n = Number.parseFloat(val);
  return Number.isNaN(n) ? 0 : n;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard non disponible (HTTP ou refus)
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="px-2.5 py-1 rounded-md text-xs font-medium border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200 transition-colors cursor-pointer shrink-0"
      aria-label="Copier les coordonnées"
    >
      {copied ? "✓ Copié" : "Copier"}
    </button>
  );
}

type CoordInputGroupProps = {
  label: string;
  icon: string;
  accentClass: string;
  coords: Coords;
  onChange: (field: "x" | "z", value: string) => void;
  readOnly?: boolean;
  result?: { x: number; z: number };
};

function CoordInputGroup({
  label,
  icon,
  accentClass,
  coords,
  onChange,
  readOnly = false,
  result,
}: CoordInputGroupProps) {
  const copyText = result ? `X: ${result.x} / Z: ${result.z}` : `X: ${coords.x} / Z: ${coords.z}`;

  return (
    <div className="rounded-[--radius-card] p-5 space-y-4 bg-[var(--color-surface)] [box-shadow:var(--shadow-card)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl" aria-hidden>
            {icon}
          </span>
          <h2 className={`text-lg font-semibold ${accentClass}`}>{label}</h2>
        </div>
        <CopyButton text={copyText} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {(["x", "z"] as const).map((axis) => (
          <div key={axis} className="space-y-1.5">
            <label
              className="text-neutral-400 text-sm font-medium uppercase tracking-wide"
              htmlFor={`${label}-${axis}`}
            >
              {axis.toUpperCase()}
            </label>
            {readOnly ? (
              <div
                className="w-full px-3 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 font-mono text-lg font-bold text-neutral-100 select-all"
                role="status"
              >
                {result ? result[axis] : "—"}
              </div>
            ) : (
              <input
                id={`${label}-${axis}`}
                type="number"
                value={coords[axis]}
                onChange={(e) => onChange(axis, e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 font-mono text-lg text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
              />
            )}
          </div>
        ))}
      </div>

      {readOnly && result && (
        <p className="font-mono text-sm text-neutral-500 text-center">
          X: <span className={`font-bold ${accentClass}`}>{result.x}</span> / Z:{" "}
          <span className={`font-bold ${accentClass}`}>{result.z}</span>
        </p>
      )}
    </div>
  );
}

export default function PortalCalculator() {
  const [overworld, setOverworld] = useState<Coords>({ x: "", z: "" });
  const [nether, setNether] = useState<Coords>({ x: "", z: "" });
  const [activeSource, setActiveSource] = useState<"overworld" | "nether" | null>(null);

  const handleOverworldChange = (field: "x" | "z", value: string) => {
    setOverworld((prev) => ({ ...prev, [field]: value }));
    setActiveSource("overworld");
  };

  const handleNetherChange = (field: "x" | "z", value: string) => {
    setNether((prev) => ({ ...prev, [field]: value }));
    setActiveSource("nether");
  };

  const netherResult =
    activeSource === "overworld"
      ? {
          x: Math.round(toNumber(overworld.x) / 8),
          z: Math.round(toNumber(overworld.z) / 8),
        }
      : null;

  const overworldResult =
    activeSource === "nether"
      ? {
          x: Math.round(toNumber(nether.x) * 8),
          z: Math.round(toNumber(nether.z) * 8),
        }
      : null;

  return (
    <div className="space-y-6">
      {/* Tip */}
      <div className="rounded-lg border border-accent-800 bg-accent-950 px-4 py-3 text-accent-300 text-sm">
        <strong>Rappel :</strong> 1 bloc Nether = 8 blocs Overworld. Tape tes coordonnées d'un côté,
        le résultat s'affiche instantanément de l'autre.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Overworld */}
        <div className="space-y-3">
          <CoordInputGroup
            label="Overworld"
            icon="🌍"
            accentClass="text-brand-400"
            coords={overworld}
            onChange={handleOverworldChange}
          />
          {activeSource === "nether" && overworldResult && (
            <CoordInputGroup
              label="Overworld (résultat)"
              icon="🌍"
              accentClass="text-brand-400"
              coords={overworld}
              onChange={handleOverworldChange}
              readOnly
              result={overworldResult}
            />
          )}
        </div>

        {/* Flèche centrale */}
        <div
          className="hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden
        >
          <span className="text-2xl text-neutral-600">⇄</span>
        </div>

        {/* Nether */}
        <div className="space-y-3">
          <CoordInputGroup
            label="Nether"
            icon="🔥"
            accentClass="text-accent-400"
            coords={nether}
            onChange={handleNetherChange}
          />
          {activeSource === "overworld" && netherResult && (
            <CoordInputGroup
              label="Nether (résultat)"
              icon="🔥"
              accentClass="text-accent-400"
              coords={nether}
              onChange={handleNetherChange}
              readOnly
              result={netherResult}
            />
          )}
        </div>
      </div>

      {/* Bouton reset */}
      {activeSource && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setOverworld({ x: "", z: "" });
              setNether({ x: "", z: "" });
              setActiveSource(null);
            }}
            className="px-4 py-2 rounded-lg border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200 text-sm font-medium transition-colors cursor-pointer"
          >
            Réinitialiser
          </button>
        </div>
      )}
    </div>
  );
}
