"use client";

import { useState } from "react";
import Link from "next/link";
import { TREE_SPECIES } from "@/data/species";
import { getVerificationBadgeLabel } from "@/data/sources";

const FILTERS = ["Tümü", "İğne Yapraklı", "Geniş Yapraklı", "Endemik"] as const;

export default function SpeciesCatalog() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tümü");

  const filtered = TREE_SPECIES.filter((sp) => {
    if (filter === "Tümü") return true;
    if (filter === "Endemik") return sp.endemism === "Endemik";
    return sp.leafType === filter;
  });

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--color-border)] pb-3">
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`cursor-pointer font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                active
                  ? "font-semibold text-[var(--color-forest)] underline underline-offset-4"
                  : "text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sp) => {
          const conservationDisplay =
            sp.conservation.status === "verified" &&
            "category" in sp.conservation &&
            sp.conservation.category
              ? sp.conservation.category
              : "Kaynak Bekliyor";

          return (
            <article
              key={sp.id}
              className="flex flex-col justify-between border-l border-[var(--color-border)] pl-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
                  <span className="text-[var(--color-forest)]">
                    {sp.leafType.toUpperCase()}
                  </span>
                  <span
                    className={
                      sp.endemism === "Endemik"
                        ? "font-semibold text-[var(--color-marker)]"
                        : "text-[var(--color-ink-subtle)]"
                    }
                  >
                    {sp.endemism.toUpperCase()}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-3xl text-[var(--color-ink)]">
                  <Link
                    href={`/turler/${sp.id}`}
                    className="hover:text-[var(--color-forest)]"
                  >
                    {sp.commonName}
                  </Link>
                </h2>

                <p className="mt-1 font-mono text-[11px] italic text-[var(--color-ink-subtle)]">
                  {sp.latinName}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {sp.summary}
                </p>
              </div>

              <div className="mt-5">
                <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)] text-xs">
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                      RAKIM ({getVerificationBadgeLabel(sp.elevationClaim.status).toUpperCase()})
                    </dt>
                    <dd className="font-medium text-[var(--color-ink)]">
                      {sp.elevationRange}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                      MAKS. BOY
                    </dt>
                    <dd className="font-medium text-[var(--color-ink)]">
                      {sp.maxHeight}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                      KORUMA STATÜSÜ
                    </dt>
                    <dd className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                      {conservationDisplay}
                    </dd>
                  </div>
                </dl>

                <div className="mt-3">
                  <Link
                    href={`/turler/${sp.id}`}
                    className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--color-forest)] hover:underline"
                  >
                    BOTANİK PROFİLİ AÇ →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
