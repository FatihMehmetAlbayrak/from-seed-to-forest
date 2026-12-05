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

export default function TurkeyMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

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

  const previewForest =
    projectedForests.find((f) => f.id === (hoveredId ?? selectedId)) ?? null;
  const selectedForest =
    projectedForests.find((f) => f.id === selectedId) ?? null;

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto overflow-visible"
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
          <g stroke="var(--text-primary)" strokeOpacity="0.05" strokeWidth="0.75">
            <line x1="16" y1="108" x2="984" y2="108" strokeDasharray="3 6" />
            <line x1="16" y1="215" x2="984" y2="215" strokeDasharray="3 6" />
            <line x1="16" y1="322" x2="984" y2="322" strokeDasharray="3 6" />
            <line x1="250" y1="12" x2="250" y2="418" strokeDasharray="3 6" />
            <line x1="500" y1="12" x2="500" y2="418" strokeDasharray="3 6" />
            <line x1="750" y1="12" x2="750" y2="418" strokeDasharray="3 6" />
          </g>

          {/* Real Turkey SVG Borders — thin black lines on off-white */}
          <path
            d={pathD}
            fill="#FFFFFF"
            stroke="var(--text-primary)"
            strokeWidth="1.05"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Interactive Forest Markers */}
          {projectedForests.map((f) => (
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

      {/* Subtle cartographic scale bar */}
      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[var(--text-primary)]/50">
        <span>KISA BİLGİ İÇİN ÜZERİNE GELİN · DETAY İÇİN TIKLAYIN</span>
        <div className="hidden sm:flex items-center gap-2">
          <div className="h-1.5 w-16 border-b border-l border-r border-[var(--text-primary)]/40" />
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
