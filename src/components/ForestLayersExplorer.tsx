"use client";

import { useState } from "react";
import { FOREST_LAYERS } from "@/data/ecosystem";

export default function ForestLayersExplorer() {
  const [activeId, setActiveId] = useState(FOREST_LAYERS[0].id);
  const current =
    FOREST_LAYERS.find((l) => l.id === activeId) ?? FOREST_LAYERS[0];

  const isLayerActive = (id: string) => current.id === id;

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
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(layer.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-baseline justify-between gap-4 py-4 px-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] ${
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

          <div className="space-y-6">
            {/* Unified Ecosystem Vertical Cross-Section SVG */}
            <div className="border border-[var(--color-border)] bg-[var(--color-paper)] p-4">
              <svg
                viewBox="0 0 480 210"
                className="h-auto w-full"
                role="img"
                aria-label={`Orman dikey kesiti: ${current.title}`}
              >
                {/* Background subtle elevation guides */}
                <g stroke="var(--color-ink)" strokeOpacity="0.08" strokeDasharray="3 4">
                  <line x1="12" y1="62" x2="468" y2="62" />
                  <line x1="12" y1="118" x2="468" y2="118" />
                  <line x1="12" y1="158" x2="468" y2="158" />
                </g>

                {/* Soil line */}
                <line
                  x1="12"
                  y1="158"
                  x2="468"
                  y2="158"
                  stroke="#8A7358"
                  strokeWidth="1.5"
                />

                {/* 4. Rizosfer & Mikoriza */}
                <g
                  className={`transition-opacity duration-300 motion-reduce:transition-none ${
                    isLayerActive("rizosfer") ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <rect x="12" y="159" width="456" height="44" fill="#EAE8E0" fillOpacity="0.45" />
                  <path
                    d="M140 158 Q128 178 96 192 M140 158 Q152 180 184 196 M280 158 Q264 176 232 194 M280 158 Q298 182 332 195 M380 158 Q372 178 352 190"
                    fill="none"
                    stroke="#8A7358"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Mycorrhizal web connections */}
                  <path
                    d="M96 192 Q165 184 232 194 Q290 184 352 190"
                    fill="none"
                    stroke="#315B43"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                </g>

                {/* 2. Orta Katman & Genç Gövdeler */}
                <g
                  className={`transition-opacity duration-300 motion-reduce:transition-none ${
                    isLayerActive("orta-katman") ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <line x1="140" y1="158" x2="140" y2="56" stroke="#8A7358" strokeWidth="6" strokeLinecap="round" />
                  <line x1="280" y1="158" x2="280" y2="48" stroke="#8A7358" strokeWidth="8" strokeLinecap="round" />
                  <line x1="380" y1="158" x2="380" y2="76" stroke="#8A7358" strokeWidth="4.5" strokeLinecap="round" />
                  <ellipse cx="380" cy="82" rx="28" ry="22" fill="#78917B" fillOpacity="0.72" />
                  <ellipse cx="212" cy="108" rx="22" ry="18" fill="#78917B" fillOpacity="0.6" />
                  <line x1="212" y1="158" x2="212" y2="112" stroke="#B5A18A" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* 3. Çalı & Orman Örtüsü */}
                <g
                  className={`transition-opacity duration-300 motion-reduce:transition-none ${
                    isLayerActive("ortu-cali") ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <ellipse cx="78" cy="146" rx="34" ry="14" fill="#78917B" fillOpacity="0.78" />
                  <ellipse cx="182" cy="149" rx="26" ry="11" fill="#315B43" fillOpacity="0.68" />
                  <ellipse cx="332" cy="148" rx="30" ry="12" fill="#78917B" fillOpacity="0.75" />
                  <ellipse cx="424" cy="150" rx="24" ry="10" fill="#315B43" fillOpacity="0.65" />
                </g>

                {/* 1. Kanopi (Taç Katmanı) */}
                <g
                  className={`transition-opacity duration-300 motion-reduce:transition-none ${
                    isLayerActive("kanopi") ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <ellipse cx="140" cy="48" rx="58" ry="28" fill="#315B43" fillOpacity="0.86" />
                  <ellipse cx="280" cy="42" rx="74" ry="32" fill="#263D30" fillOpacity="0.88" />
                  <ellipse cx="215" cy="52" rx="46" ry="24" fill="#78917B" fillOpacity="0.72" />
                </g>
              </svg>
            </div>

            <div
              key={current.id}
              className="editorial-panel-enter border border-[var(--color-border)] bg-[var(--color-sand-soft)] p-6 md:p-8"
            >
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
      </div>
    </section>
  );
}
