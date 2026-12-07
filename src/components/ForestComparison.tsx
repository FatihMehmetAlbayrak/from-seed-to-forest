"use client";

import { useState } from "react";
import Link from "next/link";
import { FORESTS } from "@/data/forests";

export default function ForestComparison() {
  const [leftId, setLeftId] = useState(FORESTS[9]?.id ?? FORESTS[0].id); // Kaçkar & Fırtına
  const [rightId, setRightId] = useState(FORESTS[11]?.id ?? FORESTS[1].id); // Sarıkamış

  const left = FORESTS.find((f) => f.id === leftId) ?? FORESTS[0];
  const right = FORESTS.find((f) => f.id === rightId) ?? FORESTS[1];

  const rows = [
    { label: "ŞEHİR / KONUM", leftVal: left.city, rightVal: right.city },
    { label: "İKLİM KUŞAĞI", leftVal: left.climate, rightVal: right.climate },
    { label: "RAKIM BANDI", leftVal: left.elevation, rightVal: right.elevation },
    { label: "ALAN", leftVal: left.area, rightVal: right.area },
    { label: "BAŞLICA TÜRLER", leftVal: left.species, rightVal: right.species },
  ];

  return (
    <section
      id="karsilastir"
      aria-label="Ekosistem karşılaştırma aracı"
      className="border-t border-[var(--color-border)] bg-[var(--color-sand-soft)] py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="max-w-2xl">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-forest)]">
            KARŞILAŞTIRMA ARACI
          </div>
          <h2 className="editorial-stage-title mt-2">
            İki Ekosistemi Yan Yana İncele
          </h2>
          <p className="editorial-body mt-2">
            Türkiye’nin farklı coğrafi kuşaklarındaki iki ormanı seçerek rakım,
            alan, iklim ve baskın ağaç türlerini karşılaştırın.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label
              htmlFor="compare-left"
              className="block font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]"
            >
              BİRİNCİ ORMAN
            </label>
            <select
              id="compare-left"
              value={left.id}
              onChange={(e) => setLeftId(e.target.value)}
              className="mt-2 w-full border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-forest)] focus:outline-none"
            >
              {FORESTS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.forest} ({f.city})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="compare-right"
              className="block font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]"
            >
              İKİNCİ ORMAN
            </label>
            <select
              id="compare-right"
              value={right.id}
              onChange={(e) => setRightId(e.target.value)}
              className="mt-2 w-full border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-forest)] focus:outline-none"
            >
              {FORESTS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.forest} ({f.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto border-t border-b border-[var(--color-border)] bg-[var(--color-paper)]">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="w-1/4 px-4 py-4 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  KRİTER
                </th>
                <th className="w-3/8 px-4 py-4 font-serif text-xl font-normal text-[var(--color-ink)]">
                  <Link
                    href={`/ormanlar/${left.id}`}
                    className="hover:text-[var(--color-forest)]"
                  >
                    {left.forest}
                  </Link>
                </th>
                <th className="w-3/8 px-4 py-4 font-serif text-xl font-normal text-[var(--color-ink)]">
                  <Link
                    href={`/ormanlar/${right.id}`}
                    className="hover:text-[var(--color-forest)]"
                  >
                    {right.forest}
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="px-4 py-3.5 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
                    {row.label}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[var(--color-ink)]">
                    {row.leftVal}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[var(--color-ink)]">
                    {row.rightVal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
