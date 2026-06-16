import type { Metadata } from "next";
import OreDepthChart from "@/components/OreDepthChart";
import { minerais } from "@/lib/data/minerais";

export const metadata: Metadata = {
  title: "Guide des Minerais",
  description: "Couches optimales, biomes et outils requis pour chaque minerai Minecraft.",
};

export default function MineraisPage() {
  return (
    <div className="px-6 py-12 max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <p className="text-brand-400 text-sm font-mono tracking-widest uppercase">Guide</p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-50">Guide des Minerais</h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Distribution verticale, couches optimales et outils requis pour chaque minerai.
        </p>
      </div>

      <OreDepthChart minerais={minerais} />
    </div>
  );
}
