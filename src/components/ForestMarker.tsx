"use client";

import type { ForestPoint } from "@/data/forests";

export interface ProjectedForest extends ForestPoint {
  x: number;
  y: number;
}

interface ForestMarkerProps {
  forest: ProjectedForest;
  isHovered: boolean;
  isSelected: boolean;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onSelect: (id: string) => void;
}

export default function ForestMarker({
  forest,
  isHovered,
  isSelected,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: ForestMarkerProps) {
  const isLit = isHovered || isSelected;
  const markerX = Number(forest.x.toFixed(3));
  const markerY = Number(forest.y.toFixed(3));

  return (
    <g
      className="cursor-pointer"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") onHoverStart(forest.id);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") onHoverEnd(forest.id);
      }}
      onClick={() => onSelect(forest.id)}
      role="button"
      tabIndex={0}
      aria-label={`${forest.city} - ${forest.forest}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(forest.id);
        }
      }}
    >
      {/* Generous invisible hit area for mouse & touch */}
      <circle cx={markerX} cy={markerY} r="32" fill="rgba(0,0,0,0.001)" />

      {/* Selected gentle breathing ring */}
      {isSelected && (
        <circle
          cx={markerX}
          cy={markerY}
          r={20}
          fill="none"
          stroke="var(--color-marker)"
          strokeWidth="1"
          className="marker-selected-pulse"
        />
      )}

      {/* Soft red glow halo */}
      <circle
        cx={markerX}
        cy={markerY}
        r={isLit ? 15 : 8}
        fill={isLit ? "rgba(200, 61, 61, 0.24)" : "rgba(200, 61, 61, 0.08)"}
        stroke={isLit ? "rgba(200, 61, 61, 0.62)" : "rgba(200, 61, 61, 0.28)"}
        strokeWidth={isLit ? "1.35" : "0.75"}
        filter={isLit ? "url(#markerGlow)" : undefined}
        className="transition-all duration-200 motion-reduce:transition-none"
      />

      {/* Core dark crimson marker */}
      <circle
        cx={markerX}
        cy={markerY}
        r={isSelected ? 7.5 : isHovered ? 6.4 : 4.2}
        fill="var(--color-marker)"
        stroke="var(--color-paper)"
        strokeWidth="1.5"
        className="transition-all duration-200 motion-reduce:transition-none"
      />
    </g>
  );
}
