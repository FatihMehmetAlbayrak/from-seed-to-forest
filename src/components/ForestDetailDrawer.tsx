"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import VerificationBadge from "@/components/ui/VerificationBadge";
import type { ForestPoint } from "@/data/forests";

interface ForestDetailDrawerProps {
  forest: ForestPoint | null;
  onClose: () => void;
}

export default function ForestDetailDrawer({
  forest,
  onClose,
}: ForestDetailDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (forest && !wasOpenRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (!forest && wasOpenRef.current) {
      wasOpenRef.current = false;
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }
  }, [forest]);

  useEffect(() => {
    if (!forest) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [forest, onClose]);

  if (!forest) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="forest-drawer-title"
      className="editorial-panel-enter fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--color-border-strong)] bg-[var(--color-paper)]/96 px-6 py-5 backdrop-blur-sm md:bottom-6 md:left-auto md:right-14 md:w-[400px] md:border md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-marker)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-marker)]" />
            {forest.city}
          </div>
          <h3
            id="forest-drawer-title"
            className="mt-1 font-serif text-2xl text-[var(--color-ink)]"
          >
            {forest.forest}
          </h3>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="min-h-[36px] cursor-pointer border border-[var(--color-border-strong)] bg-[var(--color-sand)] px-3 py-1 font-mono text-[10px] tracking-wider text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
        >
          KAPAT ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
        {forest.detailInfo}
      </p>

      {/* Editorial hairline table */}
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
          <dt className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            <span>ALAN</span>
            <VerificationBadge status={forest.areaClaim.status} />
          </dt>
          <dd className="text-xs font-semibold text-[var(--color-forest)]">
            {forest.area}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)]">
            <span>RAKIM</span>
            <VerificationBadge status={forest.elevationClaim.status} />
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
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          href={`/ormanlar/${forest.id}`}
          className="inline-flex min-h-[36px] items-center font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-forest)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
        >
          TAM ORMAN PROFİLİ →
        </Link>
        <Link
          href="/ormanlar#karsilastir"
          className="inline-flex min-h-[36px] items-center font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
        >
          KARŞILAŞTIR
        </Link>
      </div>
    </aside>
  );
}
