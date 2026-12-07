"use client";

import type { StageFloor } from "@/data/stages";
import ProgressIndicator from "./ProgressIndicator";

interface GrowthStageProps {
  stageData: StageFloor;
  index: number;
  total: number;
}

export default function GrowthStage({
  stageData,
  index,
  total,
}: GrowthStageProps) {
  const stepNumber = index + 1;

  return (
    <article
      id={stageData.id}
      data-stage={index}
      className={`flex flex-col justify-center py-12 md:py-16 lg:min-h-[78svh] lg:py-24 ${
        index > 0 ? "border-t border-[var(--color-border)]" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-semibold tracking-[0.24em] text-[var(--color-forest)]">
          {stageData.num} — {stageData.title.toUpperCase()}
        </span>
      </div>

      <h2 className="editorial-stage-title mt-4">{stageData.title}</h2>

      <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
        {stageData.latinTerm}
      </p>

      <p className="mt-4 text-base font-medium text-[var(--color-forest)]">
        {stageData.subtitle}
      </p>

      <p className="editorial-body mt-4">{stageData.description}</p>

      {/* Scientific Facts */}
      <dl className="mt-8 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
        {stageData.scientificFacts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
              {fact.label}
            </dt>
            <dd className="text-right text-xs font-semibold text-[var(--color-ink)] sm:text-sm">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7">
        <ProgressIndicator current={stepNumber} total={total} />
      </div>
    </article>
  );
}
