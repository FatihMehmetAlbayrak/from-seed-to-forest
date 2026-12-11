"use client";

import { useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, Geometry } from "geojson";
import turkeyGeoRaw from "@/data/turkey.json";
import { FORESTS } from "@/data/forests";
import ForestMarker, { type ProjectedForest } from "./ForestMarker";
import ForestTooltip from "./ForestTooltip";
import ForestDetailDrawer from "./ForestDetailDrawer";

const WIDTH = 1000;
const HEIGHT = 430;

const CLIMATE_FILTERS = [
  { id: "all", label: "Tümü" },
  { id: "Karadeniz", label: "Karadeniz" },
  { id: "Marmara", label: "Marmara" },
  { id: "Akdeniz", label: "Akdeniz" },
  { id: "Yüksek", label: "Yüksek Dağ & Karasal" },
] as const;

function matchesClimateFilter(climate: string, filterId: string): boolean {
  if (filterId === "all") return true;
  if (filterId === "Yüksek") {
    return (
      climate.includes("Yüksek") ||
      climate.includes("Karasal") ||
      climate.includes("Alpin")
    );
  }
  return climate.includes(filterId);
}

export default function TurkeyMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [climateFilter, setClimateFilter] = useState<string>("all");

  const { pathD, projectedForests } = useMemo(() => {
    const feature = turkeyGeoRaw as unknown as Feature<Geometry>;
    const projection = geoMercator().fitExtent(
      [
        [24, 16],
        [WIDTH - 24, HEIGHT - 16],
      ],
      feature
    );
    const pathGen = geoPath(projection);
    const d = pathGen(feature) || "";

    const pts: ProjectedForest[] = FORESTS.map((f) => {
      const coords = projection([f.lon, f.lat]) || [0, 0];
      return {
        ...f,
        x: Number(coords[0].toFixed(3)),
        y: Number(coords[1].toFixed(3)),
      };
    });

    return { pathD: d, projectedForests: pts };
  }, []);

  const visibleForests = useMemo(
    () =>
      projectedForests.filter((f) =>
        matchesClimateFilter(f.climate, climateFilter)
      ),
    [projectedForests, climateFilter]
  );

  const previewForest =
    visibleForests.find((f) => f.id === (hoveredId ?? selectedId)) ?? null;
  const selectedForest =
    visibleForests.find((f) => f.id === selectedId) ?? null;

  const handleFilterChange = (nextFilter: string) => {
    setClimateFilter(nextFilter);
    setHoveredId(null);
    if (selectedId) {
      const stillVisible = projectedForests.some(
        (f) => f.id === selectedId && matchesClimateFilter(f.climate, nextFilter)
      );
      if (!stillVisible) {
        setSelectedId(null);
      }
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Subtle editorial climate filter bar */}
      <div
        role="group"
        aria-label="İklim bölgesi filtreleri"
        className="mb-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-b border-[var(--color-border)] pb-3"
      >
        {CLIMATE_FILTERS.map((filter) => {
          const active = climateFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleFilterChange(filter.id)}
              className={`min-h-[36px] cursor-pointer px-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] ${
                active
                  ? "font-semibold text-[var(--color-forest)] underline underline-offset-4"
                  : "text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Türkiye Büyük Ormanları Haritası"
        >
          <defs>
            <filter
              id="markerGlow"
              x="-120%"
              y="-120%"
              width="340%"
              height="340%"
            >
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle cartographic hairline graticule */}
          <g stroke="var(--color-ink)" strokeOpacity="0.05" strokeWidth="0.75">
            <line x1="16" y1="108" x2="984" y2="108" strokeDasharray="3 6" />
            <line x1="16" y1="215" x2="984" y2="215" strokeDasharray="3 6" />
            <line x1="16" y1="322" x2="984" y2="322" strokeDasharray="3 6" />
            <line x1="250" y1="12" x2="250" y2="418" strokeDasharray="3 6" />
            <line x1="500" y1="12" x2="500" y2="418" strokeDasharray="3 6" />
            <line x1="750" y1="12" x2="750" y2="418" strokeDasharray="3 6" />
          </g>

          {/* Real Turkey SVG Borders — thin ink lines on paper */}
          <path
            d={pathD}
            fill="var(--color-paper)"
            stroke="var(--color-ink)"
            strokeWidth="1.05"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Interactive Forest Markers */}
          {visibleForests.map((f) => (
            <ForestMarker
              key={f.id}
              forest={f}
              isHovered={hoveredId === f.id}
              isSelected={selectedId === f.id}
              onHoverStart={(id) => setHoveredId(id)}
              onHoverEnd={(id) =>
                setHoveredId((prev) => (prev === id ? null : prev))
              }
              onSelect={(id) =>
                setSelectedId((prev) => (prev === id ? null : id))
              }
            />
          ))}
        </svg>

        {previewForest && !selectedForest && (
          <ForestTooltip
            forest={previewForest}
            mapWidth={WIDTH}
            mapHeight={HEIGHT}
          />
        )}
      </div>

      {/* Mobile horizontal scrollable forest selector (44px+ touch targets) */}
      <div
        role="group"
        aria-label="Harita orman seçici"
        className="mt-4 flex gap-2 overflow-x-auto pb-2 md:hidden"
      >
        {visibleForests.map((f) => {
          const isSelected = selectedId === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                setSelectedId((prev) => (prev === f.id ? null : f.id))
              }
              className={`min-h-[44px] shrink-0 cursor-pointer border px-3.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] ${
                isSelected
                  ? "border-[var(--color-marker)] bg-[var(--color-sand-soft)] text-[var(--color-ink)]"
                  : "border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)]"
              }`}
            >
              <span className="block font-mono text-[9px] tracking-[0.14em] text-[var(--color-marker)]">
                {f.city}
              </span>
              <span className="block text-xs font-medium text-[var(--color-ink)]">
                {f.forest}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle cartographic scale bar */}
      <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
        <span>KISA BİLGİ İÇİN ÜZERİNE GELİN · DETAY İÇİN TIKLAYIN</span>
        <div className="hidden items-center gap-2 sm:flex">
          <div className="h-1.5 w-16 border-b border-l border-r border-[var(--color-border-strong)]" />
          <span>0 — 250 KM</span>
        </div>
      </div>

      <ForestDetailDrawer
        forest={selectedForest}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
