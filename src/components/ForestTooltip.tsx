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
      className={`editorial-panel-enter pointer-events-none absolute z-30 hidden sm:block w-60 -translate-y-1/2 border border-[var(--color-border-strong)] bg-[var(--color-paper)]/96 px-3.5 py-2.5 backdrop-blur-sm transition-all duration-150 motion-reduce:transition-none ${
        placeLeft ? "-translate-x-[calc(100%+18px)]" : "translate-x-[18px]"
      }`}
      style={{
        left: `${leftPct}%`,
        top: `${Math.max(16, Math.min(84, topPct))}%`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-marker)]">
          {forest.city}
        </span>
        <span className="font-mono text-[9px] text-[var(--color-ink-subtle)]">
          DETAY İÇİN TIKLA
        </span>
      </div>
      <div className="mt-0.5 font-serif text-base text-[var(--color-ink)]">
        {forest.forest}
      </div>
      <div className="mt-1 text-xs leading-snug text-[var(--color-ink-muted)]">
        {forest.shortInfo}
      </div>
    </div>
  );
}
