"use client";

import { useState } from "react";
import { SEASON_PHASES } from "@/data/ecosystem";

export default function SeasonalPhenology() {
  const [seasonId, setSeasonId] = useState(SEASON_PHASES[0].id);
  const current =
    SEASON_PHASES.find((s) => s.id === seasonId) ?? SEASON_PHASES[0];

  const deciduousCanopyFill =
    current.id === "spring"
      ? "#78917B"
      : current.id === "summer"
      ? "#315B43"
      : current.id === "autumn"
      ? "#B5A18A"
      : "transparent";

  const deciduousCanopyOpacity =
    current.id === "winter" ? 0 : current.id === "spring" ? 0.85 : 0.92;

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

          <div
            role="group"
            aria-label="Mevsim seçici"
            className="flex flex-wrap gap-2"
          >
            {SEASON_PHASES.map((season) => {
              const active = season.id === current.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSeasonId(season.id)}
                  className={`min-h-[40px] cursor-pointer border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] ${
                    active
                      ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-paper)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {season.name.toLocaleUpperCase("tr-TR")}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-8 lg:grid-cols-[55%_45%]">
          <div key={current.id} className="editorial-panel-enter">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
              {current.name.toLocaleUpperCase("tr-TR")} ·{" "}
              {current.months.toLocaleUpperCase("tr-TR")}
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

          <div className="space-y-4">
            {/* Dual-Species Botanical Phenology SVG (Deciduous vs Evergreen) */}
            <div className="border border-[var(--color-border)] bg-[var(--color-paper)] p-4">
              <svg
                viewBox="0 0 420 170"
                className="h-auto w-full"
                role="img"
                aria-label={`${current.name} mevsiminde yaprak döken ve herdem yeşil tür karşılaştırması`}
              >
                {/* Ground */}
                <line
                  x1="16"
                  y1="142"
                  x2="404"
                  y2="142"
                  stroke="#8A7358"
                  strokeWidth="1.4"
                />
                {current.id === "winter" && (
                  <rect
                    x="16"
                    y="138"
                    width="388"
                    height="4"
                    fill="#EAE8E0"
                    className="transition-opacity duration-500 motion-reduce:transition-none"
                  />
                )}

                {/* Left: Yaprak Döken (Doğu Kayını) */}
                <g>
                  <path
                    d="M115 142 L115 84 M115 104 L88 76 M115 96 L142 74 M115 84 L104 58"
                    fill="none"
                    stroke="#8A7358"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  {/* Canopy */}
                  <g
                    style={{ opacity: deciduousCanopyOpacity }}
                    className="transition-all duration-500 motion-reduce:transition-none"
                  >
                    <ellipse cx="115" cy="64" rx="48" ry="32" fill={deciduousCanopyFill} />
                    <ellipse cx="92" cy="74" rx="28" ry="20" fill={deciduousCanopyFill} fillOpacity="0.85" />
                    <ellipse cx="138" cy="74" rx="28" ry="20" fill={deciduousCanopyFill} fillOpacity="0.85" />
                  </g>

                  {/* Spring buds */}
                  {current.id === "spring" && (
                    <g fill="#EAE8E0">
                      <circle cx="92" cy="58" r="2.5" />
                      <circle cx="122" cy="48" r="2.5" />
                      <circle cx="138" cy="68" r="2.5" />
                    </g>
                  )}

                  {/* Autumn falling leaves */}
                  {current.id === "autumn" && (
                    <g fill="#8A7358">
                      <ellipse cx="86" cy="96" rx="4" ry="2.2" className="leaf-fall-gentle" />
                      <ellipse cx="132" cy="90" rx="4" ry="2.2" className="leaf-fall-gentle" />
                    </g>
                  )}

                  <text
                    x="115"
                    y="160"
                    textAnchor="middle"
                    fill="var(--color-ink-subtle)"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    YAPRAK DÖKEN (KAYIN)
                  </text>
                </g>

                {/* Right: Herdem Yeşil (Toros Sediri / Ladin) */}
                <g>
                  <line
                    x1="305"
                    y1="142"
                    x2="305"
                    y2="46"
                    stroke="#8A7358"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Evergreen tiers stay green year-round */}
                  <polygon
                    points="305,28 262,80 348,80"
                    fill={current.id === "winter" ? "#263D30" : "#315B43"}
                    className="transition-colors duration-500 motion-reduce:transition-none"
                  />
                  <polygon
                    points="305,54 252,108 358,108"
                    fill={current.id === "winter" ? "#263D30" : "#315B43"}
                    className="transition-colors duration-500 motion-reduce:transition-none"
                  />
                  <polygon
                    points="305,82 246,130 364,130"
                    fill="#263D30"
                    className="transition-colors duration-500 motion-reduce:transition-none"
                  />

                  {/* Spring fresh shoot tips */}
                  {current.id === "spring" && (
                    <g fill="#78917B">
                      <circle cx="262" cy="80" r="2.5" />
                      <circle cx="348" cy="80" r="2.5" />
                      <circle cx="252" cy="108" r="2.5" />
                      <circle cx="358" cy="108" r="2.5" />
                    </g>
                  )}

                  {/* Winter frost/snow resting on evergreen boughs */}
                  {current.id === "winter" && (
                    <g stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="292" y1="44" x2="318" y2="44" />
                      <line x1="274" y1="80" x2="336" y2="80" />
                      <line x1="264" y1="108" x2="346" y2="108" />
                    </g>
                  )}

                  <text
                    x="305"
                    y="160"
                    textAnchor="middle"
                    fill="var(--color-ink-subtle)"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    HERDEM YEŞİL (SEDİR / LADİN)
                  </text>
                </g>
              </svg>
            </div>

            <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)] bg-[var(--color-paper)] px-5">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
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
      </div>
    </section>
  );
}
