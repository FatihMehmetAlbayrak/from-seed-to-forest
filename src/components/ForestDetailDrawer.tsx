"use client";

import type { ForestPoint } from "@/data/forests";

interface ForestDetailDrawerProps {
  forest: ForestPoint | null;
  onClose: () => void;
}

export default function ForestDetailDrawer({
  forest,
  onClose,
}: ForestDetailDrawerProps) {
  if (!forest) return null;

  return (
    <aside
      aria-label="Orman detay paneli"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#DCD6C8] bg-[#F8F8F5]/95 px-6 py-5 shadow-[0_-20px_50px_-20px_rgba(32,35,31,0.18)] backdrop-blur-md md:bottom-6 md:left-auto md:right-14 md:w-[400px] md:border md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C83D3D]">
            <span className="h-2 w-2 rounded-full bg-[#C83D3D]" />
            {forest.city}
          </div>
          <h3 className="mt-1 font-serif text-2xl text-[#20231F]">
            {forest.forest}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer border border-[#DCD6C8] bg-[#EFECE4] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#20231F]/75 transition-colors hover:border-[#20231F] hover:text-[#20231F]"
        >
          KAPAT ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#20231F]/80">
        {forest.detailInfo}
      </p>

      {/* Editorial hairline table instead of heavy cards */}
      <dl className="mt-5 divide-y divide-[#DCD6C8] border-t border-b border-[#DCD6C8]">
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[#20231F]/55">
            BAŞLICA TÜRLER
          </dt>
          <dd className="text-right text-xs font-medium text-[#20231F]">
            {forest.species}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[#20231F]/55">
            ALAN
          </dt>
          <dd className="text-xs font-semibold text-[#315B43]">{forest.area}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[#20231F]/55">
            RAKIM
          </dt>
          <dd className="text-xs font-semibold text-[#315B43]">
            {forest.elevation}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[#20231F]/55">
            İKLİM KUŞAĞI
          </dt>
          <dd className="text-xs font-medium text-[#20231F]">
            {forest.climate}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
