"use client";

import { useState } from "react";
import { SEASON_PHASES } from "@/data/ecosystem";

export default function SeasonalPhenology() {
  const [seasonId, setSeasonId] = useState(SEASON_PHASES[0].id);
  const current =
    SEASON_PHASES.find((s) => s.id === seasonId) ?? SEASON_PHASES[0];

  return (
    <section
      id="fenoloji"
      aria-label="Mevsimsel fenoloji"
      className="border-t border-[var(--color-border)] bg-[var(--color-sand-soft)] py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-forest)]">
              MEVSİMSEL FENOLOJİ
            </div>
            <h2 className="editorial-stage-title mt-2">
              Dört Mevsimde Orman Döngüsü
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SEASON_PHASES.map((season) => {
              const active = season.id === current.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  onClick={() => setSeasonId(season.id)}
                  className={`cursor-pointer border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    active
                      ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-paper)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {season.name.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-8 lg:grid-cols-[55%_45%]">
          <div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
              {current.name.toUpperCase()} · {current.months.toUpperCase()}
            </div>
            <h3 className="mt-2 font-serif text-3xl text-[var(--color-ink)]">
              {current.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {current.physiology}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {current.forestState}
            </p>
          </div>

          <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)] bg-[var(--color-paper)] px-5">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  {m.label}
                </dt>
                <dd className="text-right text-sm font-semibold text-[var(--color-forest)]">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
