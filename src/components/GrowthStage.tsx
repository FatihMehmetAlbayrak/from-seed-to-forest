"use client";

import type { StageFloor } from "@/data/stages";
import MediaFrame from "./MediaFrame";
import ProgressIndicator from "./ProgressIndicator";

interface GrowthStageProps {
  stageData: StageFloor;
  index: number;
  total: number;
  isActive: boolean;
}

export default function GrowthStage({
  stageData,
  index,
  total,
  isActive,
}: GrowthStageProps) {
  const stepNumber = index + 1;

  return (
    <article
      id={stageData.id}
      data-stage={index}
      style={{ backgroundColor: stageData.bgVar }}
      className="relative w-full border-t border-[var(--border-hairline)] py-16 md:py-24 lg:min-h-[88svh] lg:py-28"
    >
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-[45%_55%] lg:items-start lg:gap-12">
        {/* Left Column (45% on desktop): Normal scroll flow, text first on mobile */}
        <div className="flex flex-col justify-center lg:py-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-semibold tracking-[0.24em] text-[var(--forest-green)]">
              {stageData.num} — {stageData.title.toUpperCase()}
            </span>
          </div>

          <h2 className="mt-4 font-serif text-4xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {stageData.title}
          </h2>

          <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--earth-tone)]">
            {stageData.latinTerm}
          </p>

          <p className="mt-4 text-base font-medium text-[var(--forest-green)]">
            {stageData.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {stageData.description}
          </p>

          {/* Scientific Facts */}
          <dl className="mt-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {stageData.scientificFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-primary)]/55">
                  {fact.label}
                </dt>
                <dd className="text-right text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <ProgressIndicator current={stepNumber} total={total} />
          </div>
        </div>

        {/* Right Column (55% on desktop): Sticky Media Frame */}
        <div className="lg:sticky lg:top-24">
          <MediaFrame
            stage={stageData.stage}
            media={stageData.media}
            isActive={isActive}
          />
        </div>
      </div>
    </article>
  );
}
