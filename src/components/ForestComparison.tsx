"use client";

import { useState } from "react";
import Link from "next/link";
import { FORESTS } from "@/data/forests";
import {
  getBoundaryTypeLabel,
  getVerificationBadgeLabel,
} from "@/data/sources";

export default function ForestComparison() {
  const [leftId, setLeftId] = useState(FORESTS[9]?.id ?? FORESTS[0].id); // Kaçkar & Fırtına
  const [rightId, setRightId] = useState(FORESTS[11]?.id ?? FORESTS[1].id); // Sarıkamış

  const left = FORESTS.find((f) => f.id === leftId) ?? FORESTS[0];
  const right = FORESTS.find((f) => f.id === rightId) ?? FORESTS[1];

  const leftBoundary = left.areaClaim.value?.boundaryType ?? "unspecified";
  const rightBoundary = right.areaClaim.value?.boundaryType ?? "unspecified";
  const canCompareArea =
    left.areaClaim.status === "verified" &&
    right.areaClaim.status === "verified" &&
    leftBoundary === rightBoundary;

  const rows = [
    {
      label: "ŞEHİR / KONUM",
      leftVal: left.city,
      rightVal: right.city,
      badge: null,
    },
    {
      label: "İKLİM KUŞAĞI",
      leftVal: left.climate,
      rightVal: right.climate,
      badge: getVerificationBadgeLabel(left.climateClaim.status),
    },
    {
      label: "RAKIM BANDI",
      leftVal: left.elevation,
      rightVal: right.elevation,
      badge: getVerificationBadgeLabel(left.elevationClaim.status),
    },
    {
      label: "ALAN & SINIR TİPİ",
      leftVal: `${left.area} (${getBoundaryTypeLabel(leftBoundary)})`,
      rightVal: `${right.area} (${getBoundaryTypeLabel(rightBoundary)})`,
      badge: canCompareArea ? "Doğrulanmış" : "Sayısal Kıyas Kapalı",
    },
    {
      label: "BAŞLICA TÜRLER",
      leftVal: left.species,
      rightVal: right.species,
      badge: null,
    },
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
            iklim ve baskın ağaç türlerini inceleyin.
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

        {!canCompareArea && (
          <div className="mt-6 border-l-2 border-[var(--color-marker)] bg-[var(--color-paper)] px-4 py-3 font-mono text-[11px] text-[var(--color-ink-muted)]">
            BİLGİ: Alan değerleri henüz resmi envanterle doğrulanmadığı veya
            farklı idari sınır tanımlarına ({getBoundaryTypeLabel(leftBoundary)}{" "}
            vs. {getBoundaryTypeLabel(rightBoundary)}) ait olduğu için sayısal
            alan kıyası yapılmamaktadır.
          </div>
        )}

        <div className="mt-6 overflow-x-auto border-t border-b border-[var(--color-border)] bg-[var(--color-paper)]">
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
                    <div>{row.label}</div>
                    {row.badge && (
                      <div className="mt-1 text-[9px] text-[var(--color-ink-subtle)]">
                        [{row.badge.toUpperCase()}]
                      </div>
                    )}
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
