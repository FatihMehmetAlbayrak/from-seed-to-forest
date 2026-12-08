"use client";

import Link from "next/link";
import type { ForestPoint } from "@/data/forests";
import { getVerificationBadgeLabel } from "@/data/sources";

interface ForestDetailDrawerProps {
  forest: ForestPoint | null;
  onClose: () => void;
}

export default function ForestDetailDrawer({
  forest,
  onClose,
}: ForestDetailDrawerProps) {
  if (!forest) return null;

  return (
    <aside
      aria-label="Orman detay paneli"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--color-border-strong)] bg-[var(--color-paper)]/96 px-6 py-5 backdrop-blur-sm md:bottom-6 md:left-auto md:right-14 md:w-[400px] md:border md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-marker)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-marker)]" />
            {forest.city}
          </div>
          <h3 className="mt-1 font-serif text-2xl text-[var(--color-ink)]">
            {forest.forest}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer border border-[var(--color-border-strong)] bg-[var(--color-sand)] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
        >
          KAPAT ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
        {forest.detailInfo}
      </p>

      {/* Editorial hairline table instead of heavy cards */}
      <dl className="mt-5 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            BAŞLICA TÜRLER
          </dt>
          <dd className="text-right text-xs font-medium text-[var(--color-ink)]">
            {forest.species}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            ALAN
          </dt>
          <dd className="text-xs font-semibold text-[var(--color-forest)]">{forest.area}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            RAKIM
          </dt>
          <dd className="text-xs font-semibold text-[var(--color-forest)]">
            {forest.elevation}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            İKLİM KUŞAĞI
          </dt>
          <dd className="text-xs font-medium text-[var(--color-ink)]">
            {forest.climate}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            VERİ DURUMU
          </dt>
          <dd className="font-mono text-[10px] tracking-[0.12em] text-[var(--color-ink-muted)]">
            {getVerificationBadgeLabel(forest.coordinateClaim.status)} Konum ·{" "}
            {getVerificationBadgeLabel(forest.areaClaim.status)} Alan
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          href={`/ormanlar/${forest.id}`}
          className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-forest)] hover:underline"
        >
          TAM ORMAN PROFİLİ →
        </Link>
        <Link
          href="/ormanlar#karsilastir"
          className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
        >
          KARŞILAŞTIR
        </Link>
      </div>
    </aside>
  );
}
