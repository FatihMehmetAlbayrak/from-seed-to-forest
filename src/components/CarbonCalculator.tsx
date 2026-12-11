"use client";

import { useState } from "react";
import VerificationBadge from "@/components/ui/VerificationBadge";
import { TREE_SPECIES } from "@/data/species";

const HORIZONS = [10, 25, 50] as const;

export default function CarbonCalculator() {
  const [speciesId, setSpeciesId] = useState(TREE_SPECIES[1].id); // Toros Sediri
  const [treeCount, setTreeCount] = useState(25);
  const [years, setYears] = useState<(typeof HORIZONS)[number]>(25);

  const species =
    TREE_SPECIES.find((s) => s.id === speciesId) ?? TREE_SPECIES[0];

  const isCalibrated = species.ecoCoefficients.isScientificallyCalibrated;
  const carbonRate = species.ecoCoefficients.carbonPerYearKg.value ?? 0;
  const oxygenRate = species.ecoCoefficients.oxygenKgPerYear.value ?? 0;
  const waterRate =
    species.ecoCoefficients.waterRetentionLitersPerYear.value ?? 0;

  const totalCarbonKg = carbonRate * treeCount * years;
  const totalOxygenKg = oxygenRate * treeCount * years;
  const totalWaterLiters = waterRate * treeCount * years;

  return (
    <section
      id="hesaplayici"
      aria-label="Karbon, oksijen ve su etkisi hesaplayıcı"
      className="border-t border-[var(--color-border)] bg-[var(--color-sand-soft)] py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-forest)]">
              EKOLOJİK ETKİ ÇERÇEVESİ · KAVRAMSAL ÖNİZLEME
            </span>
            <VerificationBadge status="estimated" />
          </div>
          <h2 className="editorial-stage-title mt-2">
            Karbon, Oksijen ve Su Döngüsü Modeli
          </h2>
          <p className="editorial-body mt-2">
            Aşağıdaki kontroller gelecekteki doğrulanmış modelin parametre
            yapısını gösterir; tür ve zaman ufkuna göre süreçlerin nasıl
            ayrıştığını inceleyin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[45%_55%]">
          <div className="space-y-6 border border-[var(--color-border)] bg-[var(--color-paper)] p-6">
            <div>
              <label
                htmlFor="calc-species"
                className="block font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]"
              >
                AĞAÇ TÜRÜ
              </label>
              <select
                id="calc-species"
                value={species.id}
                onChange={(e) => setSpeciesId(e.target.value)}
                className="mt-2 w-full border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-forest)] focus:outline-none"
              >
                {TREE_SPECIES.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.commonName} ({sp.latinName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                <label
                  htmlFor="calc-count"
                  className="text-[var(--color-ink-subtle)]"
                >
                  AĞAÇ SAYISI
                </label>
                <span className="font-semibold text-[var(--color-forest)]">
                  {treeCount} AĞAÇ
                </span>
              </div>
              <input
                id="calc-count"
                type="range"
                min={1}
                max={200}
                value={treeCount}
                onChange={(e) => setTreeCount(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--color-forest)]"
              />
            </div>

            <div>
              <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                ZAMAN UFKU
              </div>
              <div className="mt-2 flex gap-2">
                {HORIZONS.map((h) => {
                  const active = years === h;
                  return (
                    <button
                      key={h}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setYears(h)}
                      className={`min-h-[44px] flex-1 cursor-pointer border py-2 font-mono text-xs tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)] ${
                        active
                          ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-paper)]"
                          : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      {h} YIL
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--color-ink-subtle)]">
                Kontroller kalibrasyon sonrası allometrik tür katsayısı, meşcere
                yoğunluğu ve büyüme fazını belirlemek için kullanılacaktır.
              </p>
            </div>

            {!isCalibrated && (
              <div className="border-t border-[var(--color-border)] pt-4 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-[var(--color-ink-subtle)]">
                KALİBRASYON DURUMU: {species.commonName} için yaş eğrisi,
                iklim/bonitet sınıfı ve hidrolojik katsayılar doğrulanana kadar
                sayısal çıktı geçici olarak gizlenmiştir.
              </div>
            )}
          </div>

          {isCalibrated ? (
            <div className="grid grid-cols-1 divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-paper)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  TUTULAN KARBON
                </div>
                <div className="mt-3 font-serif text-3xl text-[var(--color-forest)] sm:text-4xl">
                  {(totalCarbonKg / 1000).toFixed(1)} t
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {totalCarbonKg.toLocaleString("tr-TR")} kg CO₂
                </div>
              </div>

              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  ÜRETİLEN OKSİJEN
                </div>
                <div className="mt-3 font-serif text-3xl text-[var(--color-ink)] sm:text-4xl">
                  {(totalOxygenKg / 1000).toFixed(1)} t
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {totalOxygenKg.toLocaleString("tr-TR")} kg O₂
                </div>
              </div>

              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  TUTULAN YAĞMUR SUYU
                </div>
                <div className="mt-3 font-serif text-3xl text-[var(--color-ink)] sm:text-4xl">
                  {Math.round(totalWaterLiters / 1000).toLocaleString("tr-TR")} m³
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {totalWaterLiters.toLocaleString("tr-TR")} litre
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-paper)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-forest)]">
                  KARBON STOKU &amp; TUTUM
                </div>
                <h3 className="mt-2 font-serif text-xl text-[var(--color-ink)]">
                  Doğrusal Olmayan Büyüme
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {treeCount} adet {species.commonName} için {years} yıllık
                  birikim; fidanlık, hızlı büyüme ve olgunluk fazlarında farklı
                  hızlarda gerçekleşir. Gerçek hesaplama tür bazlı allometrik
                  denklemler gerektirir.
                </p>
              </div>

              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-forest)]">
                  NET OKSİJEN DENGESİ
                </div>
                <h3 className="mt-2 font-serif text-xl text-[var(--color-ink)]">
                  Stokiyometrik Sınır
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Net O₂ çıkışı, bağlanan net CO₂ kütlesiyle fiziksel olarak
                  sınırlıdır ve ekosistem solunumu ile ayrışma süreçleri
                  düşülmeden tek başına değerlendirilemez.
                </p>
              </div>

              <div className="p-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-forest)]">
                  SU DÖNGÜSÜ
                </div>
                <h3 className="mt-2 font-serif text-xl text-[var(--color-ink)]">
                  Tutma, İnfiltrasyon &amp; Terleme
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Taç kesişimi, toprağa sızma (infiltrasyon) ve
                  evapotranspirasyon; toprak yapısı, eğim ve yerel yağış
                  rejimine bağlı ayrı hidrolojik süreçlerdir.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
