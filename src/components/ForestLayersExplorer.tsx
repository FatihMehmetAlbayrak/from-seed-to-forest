"use client";

import { useState } from "react";
import { FOREST_LAYERS } from "@/data/ecosystem";

export default function ForestLayersExplorer() {
  const [activeId, setActiveId] = useState(FOREST_LAYERS[0].id);
  const current =
    FOREST_LAYERS.find((l) => l.id === activeId) ?? FOREST_LAYERS[0];

  return (
    <section
      id="katmanlar"
      aria-label="Ormanın dikey katmanları"
      className="py-12 md:py-16"
    >
      <div className="editorial-container">
        <div className="max-w-2xl">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-forest)]">
            DİKEY KESİT
          </div>
          <h2 className="editorial-stage-title mt-2">
            Toprak Altından Kanopiye Orman Katmanları
          </h2>
          <p className="editorial-body mt-2">
            Bir orman yalnızca gövdelerden oluşmaz; yeraltı mantar ağından en
            üst taç çatısına kadar dört ayrı yaşam katmanı birlikte çalışır.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[45%_55%] lg:items-start">
          <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
            {FOREST_LAYERS.map((layer, idx) => {
              const isSelected = layer.id === current.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={`flex w-full cursor-pointer items-baseline justify-between gap-4 py-4 px-2 text-left transition-colors ${
                    isSelected
                      ? "bg-[var(--color-sand-soft)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-forest)]">
                      0{idx + 1} · {layer.elevationLabel}
                    </span>
                    <div className="mt-1 font-serif text-2xl text-[var(--color-ink)]">
                      {layer.title}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[var(--color-ink-subtle)]">
                    {isSelected ? "●" : "○"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border border-[var(--color-border)] bg-[var(--color-sand-soft)] p-6 md:p-8">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
              YÜKSEKLİK BANDI · {current.elevationLabel}
            </div>
            <h3 className="mt-2 font-serif text-3xl text-[var(--color-ink)]">
              {current.title}
            </h3>
            <p className="mt-2 text-base font-medium text-[var(--color-forest)]">
              {current.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {current.description}
            </p>

            <dl className="mt-6 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
              <div className="py-3">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  TEMEL CANLILAR
                </dt>
                <dd className="mt-1 text-sm text-[var(--color-ink)]">
                  {current.keyOrganisms}
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  EKOLOJİK İŞLEV
                </dt>
                <dd className="mt-1 text-sm text-[var(--color-ink)]">
                  {current.ecologicalRole}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
