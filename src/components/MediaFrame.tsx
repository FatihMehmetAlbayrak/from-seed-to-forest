"use client";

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
  const hasVideo = Boolean(media.mp4 || media.webm);

  return (
    <figure className="w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-secondary)]/55">
        {hasVideo ? (
          <video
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
          <GrowthStageVisual stage={stage} isActive={isActive} />
        )}
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[var(--text-primary)]/50">
        <span>{media.caption}</span>
        <span>4 : 3</span>
      </figcaption>
    </figure>
  );
}
