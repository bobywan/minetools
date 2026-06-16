"use client";

import { useState } from "react";
import Badge from "@/components/Badge";
import type { Dimension, Minerai, Rarity } from "@/lib/data/minerais";

type Props = { minerais: Minerai[] };

type ActiveDim = "overworld" | "nether";

const DIMENSIONS: { id: ActiveDim; label: string; icon: string }[] = [
  { id: "overworld", label: "Overworld", icon: "🌍" },
  { id: "nether", label: "Nether", icon: "🔥" },
];

const BOUNDS: Record<ActiveDim, { min: number; max: number }> = {
  overworld: { min: -64, max: 320 },
  nether: { min: 0, max: 128 },
};

const KEY_Y_LEVELS: Record<ActiveDim, number[]> = {
  overworld: [320, 256, 136, 112, 16, 0, -16, -58, -64],
  nether: [128, 117, 60, 15, 8, 0],
};

const CHART_HEIGHT = 520;
const CHART_TOP_PAD = 52;
const CHART_BOTTOM_PAD = 20;
const Y_AXIS_WIDTH = 54;
const COL_WIDTH = 52;
const COL_GAP = 10;

const rarityVariant: Record<Rarity, "brand" | "accent" | "gold" | "neutral"> = {
  commun: "neutral",
  "peu commun": "brand",
  rare: "accent",
  épique: "gold",
};

const dimensionLabel: Record<Dimension, string> = {
  overworld: "Overworld",
  nether: "Nether",
  end: "End",
};

function yToPx(y: number, dim: ActiveDim): number {
  const { min, max } = BOUNDS[dim];
  return ((max - y) / (max - min)) * CHART_HEIGHT;
}

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export default function OreDepthChart({ minerais }: Props) {
  const [activeDim, setActiveDim] = useState<ActiveDim>("overworld");
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const ores = minerais.filter(
    (m): m is Minerai & { dimension: ActiveDim } => m.dimension === activeDim,
  );
  const keyLevels = KEY_Y_LEVELS[activeDim];

  const svgWidth = Y_AXIS_WIDTH + ores.length * (COL_WIDTH + COL_GAP) + 8;
  const svgHeight = CHART_TOP_PAD + CHART_HEIGHT + CHART_BOTTOM_PAD;

  const selectedOre = selected ? (minerais.find((m) => m.id === selected) ?? null) : null;
  const hoveredOre = hovered ? (ores.find((m) => m.id === hovered) ?? null) : null;
  const anyHovered = hovered !== null;

  function handleTabChange(id: ActiveDim) {
    setActiveDim(id);
    setSelected(null);
    setHovered(null);
  }

  function handleOreClick(id: string) {
    setSelected((prev) => (prev === id ? null : id));
  }

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="flex gap-2">
        {DIMENSIONS.map((dim) => (
          <button
            key={dim.id}
            type="button"
            onClick={() => handleTabChange(dim.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeDim === dim.id
                ? "bg-brand-950 text-brand-300 border border-brand-800"
                : "text-neutral-500 hover:text-neutral-200 border border-neutral-800 hover:border-neutral-700"
            }`}
          >
            <span aria-hidden>{dim.icon}</span>
            {dim.label}
          </button>
        ))}
      </div>

      {/* SVG Chart */}
      <div className="overflow-x-auto rounded-xl bg-neutral-950 border border-neutral-800">
        <div className="p-4 pb-2">
          <svg
            width={svgWidth}
            height={svgHeight}
            className="block select-none"
            aria-label={`Distribution verticale des minerais — ${activeDim}`}
          >
            {/* Horizontal grid lines + Y axis labels */}
            {keyLevels.map((y) => {
              const py = CHART_TOP_PAD + yToPx(y, activeDim);
              const isZero = y === 0;
              return (
                <g key={y}>
                  <line
                    x1={Y_AXIS_WIDTH - 4}
                    y1={py}
                    x2={svgWidth - 4}
                    y2={py}
                    stroke={isZero ? "#404040" : "#1f1f1f"}
                    strokeWidth={isZero ? 1.5 : 1}
                    strokeDasharray={isZero ? undefined : "3 4"}
                  />
                  <text
                    x={Y_AXIS_WIDTH - 8}
                    y={py + 4}
                    textAnchor="end"
                    fontSize={9}
                    fill={isZero ? "#525252" : "#404040"}
                    fontFamily="monospace"
                  >
                    {y}
                  </text>
                </g>
              );
            })}

            {/* Y axis label */}
            <text
              x={10}
              y={CHART_TOP_PAD + CHART_HEIGHT / 2}
              textAnchor="middle"
              fontSize={8}
              fill="#404040"
              fontFamily="monospace"
              transform={`rotate(-90, 10, ${CHART_TOP_PAD + CHART_HEIGHT / 2})`}
            >
              Couche Y
            </text>

            {/* Ore columns */}
            {ores.map((ore, i) => {
              const x = Y_AXIS_WIDTH + i * (COL_WIDTH + COL_GAP);
              const barTop = CHART_TOP_PAD + yToPx(ore.yMax, activeDim);
              const barBot = CHART_TOP_PAD + yToPx(ore.yMin, activeDim);
              const barHeight = Math.max(barBot - barTop, 3);
              const optY = CHART_TOP_PAD + yToPx(ore.yOptimal, activeDim);

              const isSelected = selected === ore.id;
              const isHovered = hovered === ore.id;
              const isActive = isSelected || isHovered;
              const isDimmed = anyHovered && !isHovered;
              const barOpacity = isDimmed ? 0.2 : isActive ? 0.85 : 0.55;

              return (
                // biome-ignore lint/a11y/useSemanticElements: SVG <g> ne peut pas être remplacé par <button>
                <g
                  key={ore.id}
                  role="button"
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(ore.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleOreClick(ore.id)}
                  aria-label={`${ore.nom} — Y${ore.yMin} à Y${ore.yMax}, optimal Y${ore.yOptimal}`}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && handleOreClick(ore.id)}
                >
                  {/* Full column background (event capture + track) */}
                  <rect
                    x={x}
                    y={CHART_TOP_PAD}
                    width={COL_WIDTH}
                    height={CHART_HEIGHT}
                    fill={isSelected ? "#1a1a1a" : "#141414"}
                    rx={4}
                  />

                  {/* Spawn range bar */}
                  <rect
                    x={x}
                    y={barTop}
                    width={COL_WIDTH}
                    height={barHeight}
                    fill={ore.color}
                    fillOpacity={barOpacity}
                    rx={4}
                    style={{ transition: "fill-opacity 0.15s" }}
                  />

                  {/* Selection ring */}
                  {isSelected && (
                    <rect
                      x={x - 1.5}
                      y={barTop - 1.5}
                      width={COL_WIDTH + 3}
                      height={barHeight + 3}
                      fill="none"
                      stroke={ore.color}
                      strokeWidth={1.5}
                      strokeOpacity={0.8}
                      rx={5}
                    />
                  )}

                  {/* yOptimal marker line */}
                  <line
                    x1={x + 6}
                    y1={optY}
                    x2={x + COL_WIDTH - 6}
                    y2={optY}
                    stroke={ore.color}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    strokeLinecap="round"
                    strokeOpacity={isDimmed ? 0.2 : 1}
                    style={{ transition: "stroke-width 0.15s, stroke-opacity 0.15s" }}
                  />
                  <circle
                    cx={x + COL_WIDTH / 2}
                    cy={optY}
                    r={isActive ? 3.5 : 2.5}
                    fill={ore.color}
                    fillOpacity={isDimmed ? 0.2 : 1}
                    style={{ transition: "r 0.15s, fill-opacity 0.15s" }}
                  />

                  {/* Ore icon (above bar) */}
                  <text
                    x={x + COL_WIDTH / 2}
                    y={CHART_TOP_PAD - 8}
                    textAnchor="middle"
                    fontSize={17}
                    opacity={isDimmed ? 0.25 : 1}
                    style={{ transition: "opacity 0.15s" }}
                  >
                    {ore.icon}
                  </text>

                  {/* Ore name (above icon) */}
                  <text
                    x={x + COL_WIDTH / 2}
                    y={CHART_TOP_PAD - 28}
                    textAnchor="middle"
                    fontSize={8.5}
                    fill={isActive ? ore.color : "#525252"}
                    fontFamily="monospace"
                    fontWeight={isActive ? "600" : "400"}
                    opacity={isDimmed ? 0.25 : 1}
                    style={{ transition: "fill 0.15s, opacity 0.15s" }}
                  >
                    {truncate(ore.nom, 9)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Hover info bar */}
        <div
          className={`px-4 py-2.5 border-t border-neutral-800 text-xs font-mono transition-opacity min-h-[36px] flex items-center gap-4 ${
            hoveredOre ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-live="polite"
          aria-atomic="true"
        >
          {hoveredOre && (
            <>
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block w-2 h-2 rounded-sm"
                  style={{ backgroundColor: hoveredOre.color }}
                />
                <span className="text-neutral-200 font-semibold">{hoveredOre.nom}</span>
              </span>
              <span className="text-neutral-500">
                Optimal <span className="text-neutral-300">Y {hoveredOre.yOptimal}</span>
              </span>
              <span className="text-neutral-500">
                Plage{" "}
                <span className="text-neutral-300">
                  Y {hoveredOre.yMin} → {hoveredOre.yMax}
                </span>
              </span>
              <span className="text-neutral-600 ml-auto">clic pour les détails</span>
            </>
          )}
        </div>
      </div>

      {/* Legend pills */}
      <div className="flex flex-wrap gap-2">
        {ores.map((ore) => (
          <button
            key={ore.id}
            type="button"
            onClick={() => handleOreClick(ore.id)}
            className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium transition-all ${
              selected === ore.id
                ? "border-current"
                : "border-neutral-800 text-neutral-500 hover:text-neutral-300 hover:border-neutral-700"
            }`}
            style={
              selected === ore.id
                ? { borderColor: ore.color, color: ore.color, backgroundColor: `${ore.color}10` }
                : {}
            }
          >
            <span
              className="inline-block w-2 h-2 rounded-sm flex-shrink-0"
              style={{ backgroundColor: ore.color }}
            />
            {ore.nom}
            <span className="font-mono opacity-60">Y{ore.yOptimal}</span>
          </button>
        ))}
      </div>

      {/* Detail panel */}
      {selectedOre && (
        <div
          className="rounded-xl border bg-neutral-950 p-6 space-y-5"
          style={{ borderColor: `${selectedOre.color}40` }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden>
                {selectedOre.icon}
              </span>
              <div>
                <h3 className="text-xl font-bold" style={{ color: selectedOre.color }}>
                  {selectedOre.nom}
                </h3>
                <p className="text-neutral-500 text-sm mt-0.5">
                  {dimensionLabel[selectedOre.dimension]}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={rarityVariant[selectedOre.rarete]}>{selectedOre.rarete}</Badge>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-neutral-600 hover:text-neutral-300 transition-colors text-lg leading-none ml-1"
                aria-label="Fermer le panel de détail"
              >
                ×
              </button>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="rounded-lg bg-neutral-900 border border-neutral-800 p-3 space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-mono">
                Couche optimale
              </p>
              <p className="font-mono font-bold text-xl" style={{ color: selectedOre.color }}>
                Y {selectedOre.yOptimal}
              </p>
            </div>
            <div className="rounded-lg bg-neutral-900 border border-neutral-800 p-3 space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-mono">Plage</p>
              <p className="font-mono text-neutral-200 text-sm">
                Y {selectedOre.yMin} → {selectedOre.yMax}
              </p>
              <p className="text-neutral-600 text-xs font-mono">
                {selectedOre.yMax - selectedOre.yMin} niveaux
              </p>
            </div>
            <div className="rounded-lg bg-neutral-900 border border-neutral-800 p-3 space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-mono">
                Outil requis
              </p>
              <Badge variant="accent">{selectedOre.outilLabel}</Badge>
            </div>
          </div>

          {/* Biomes */}
          {selectedOre.biomes && selectedOre.biomes.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-neutral-500 text-xs uppercase tracking-widest font-mono">
                Biomes
              </span>
              {selectedOre.biomes.map((biome) => (
                <Badge key={biome} variant="brand">
                  {biome}
                </Badge>
              ))}
            </div>
          )}

          {/* Notes */}
          <p className="text-neutral-400 text-sm leading-relaxed border-t border-neutral-800 pt-4">
            {selectedOre.notes}
          </p>
        </div>
      )}
    </div>
  );
}
