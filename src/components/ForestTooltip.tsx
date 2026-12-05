"use client";

import type { ProjectedForest } from "./ForestMarker";

interface ForestTooltipProps {
  forest: ProjectedForest;
  mapWidth: number;
  mapHeight: number;
}

export default function ForestTooltip({
  forest,
  mapWidth,
  mapHeight,
}: ForestTooltipProps) {
  const placeLeft = forest.x > mapWidth * 0.62;
  const leftPct = (forest.x / mapWidth) * 100;
  const topPct = (forest.y / mapHeight) * 100;

  return (
    <div
      className={`pointer-events-none absolute z-30 hidden sm:block w-60 -translate-y-1/2 border border-[#DCD6C8] bg-[#F8F8F5]/95 px-3.5 py-2.5 shadow-[0_14px_34px_-12px_rgba(32,35,31,0.2)] backdrop-blur-md transition-all duration-150 ${
        placeLeft ? "-translate-x-[calc(100%+18px)]" : "translate-x-[18px]"
      }`}
      style={{
        left: `${leftPct}%`,
        top: `${Math.max(16, Math.min(84, topPct))}%`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C83D3D]">
          {forest.city}
        </span>
        <span className="font-mono text-[9px] text-[#20231F]/45">
          DETAY İÇİN TIKLA
        </span>
      </div>
      <div className="mt-0.5 font-serif text-base text-[#20231F]">
        {forest.forest}
      </div>
      <div className="mt-1 text-xs leading-snug text-[#20231F]/75">
        {forest.shortInfo}
      </div>
    </div>
  );
}
