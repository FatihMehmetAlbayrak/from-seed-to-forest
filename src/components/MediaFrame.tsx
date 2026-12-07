"use client";

import { useEffect, useState } from "react";
import type { GrowthStageKey, StageMediaSource } from "@/data/stages";
import GrowthStageVisual from "./GrowthStageVisual";

interface MediaFrameProps {
  stage: GrowthStageKey;
  media: StageMediaSource;
  isActive: boolean;
}

export default function MediaFrame({
  stage,
  media,
  isActive,
}: MediaFrameProps) {
  const [displayedStage, setDisplayedStage] = useState<GrowthStageKey>(stage);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (stage === displayedStage) {
      setIsFading(false);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayedStage(stage);
      setIsFading(false);
      return;
    }

    setIsFading(true);
    const timer = window.setTimeout(() => {
      setDisplayedStage(stage);
      setIsFading(false);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [stage, displayedStage]);

  const hasVideo = Boolean(media.mp4 || media.webm);

  return (
    <figure className="w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-sand-soft)]">
        <div
          className={`h-full w-full transition-opacity duration-200 motion-reduce:transition-none ${
            isFading ? "opacity-0" : "opacity-100"
          }`}
        >
          {hasVideo ? (
            <video
              key={displayedStage}
              className="h-full w-full object-cover"
              poster={media.poster}
              playsInline
              muted
              loop
              preload="metadata"
            >
              {media.webm && <source src={media.webm} type="video/webm" />}
              {media.mp4 && <source src={media.mp4} type="video/mp4" />}
            </video>
          ) : (
            <GrowthStageVisual stage={displayedStage} isActive={isActive} />
          )}
        </div>
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
        <span>{media.caption}</span>
        <span>4 : 3</span>
      </figcaption>
    </figure>
  );
}
