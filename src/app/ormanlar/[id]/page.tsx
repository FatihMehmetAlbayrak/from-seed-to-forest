import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FORESTS } from "@/data/forests";
import {
  getRelationTypeLabel,
  getSpeciesForForest,
} from "@/data/relations";
import {
  getBoundaryTypeLabel,
  getVerificationBadgeLabel,
} from "@/data/sources";

export function generateStaticParams() {
  return FORESTS.map((forest) => ({ id: forest.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const forest = FORESTS.find((f) => f.id === id);
  if (!forest) {
    return { title: "Orman Bulunamadı — ORMAN ATLASI" };
  }
  return {
    title: `${forest.forest} (${forest.city}) — ORMAN ATLASI`,
    description: forest.detailInfo,
  };
}

export default async function ForestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = FORESTS.findIndex((f) => f.id === id);
  if (index === -1) notFound();

  const forest = FORESTS[index];
  const prevForest = FORESTS[(index - 1 + FORESTS.length) % FORESTS.length];
  const nextForest = FORESTS[(index + 1) % FORESTS.length];
  const linkedSpecies = getSpeciesForForest(forest.id);
  const boundaryType = forest.areaClaim.value?.boundaryType ?? "unspecified";

  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main className="py-12 md:py-20">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4 font-mono text-[10px] tracking-[0.16em]">
            <Link
              href="/ormanlar"
              className="text-[var(--color-ink-subtle)] hover:text-[var(--color-forest)]"
            >
              ← TÜM ORMANLAR
            </Link>
            <span className="text-[var(--color-marker)]">
              {forest.city.toUpperCase()} · {forest.lat.toFixed(2)}°N,{" "}
              {forest.lon.toFixed(2)}°E (
              {getVerificationBadgeLabel(forest.coordinateClaim.status).toUpperCase()}
              )
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[55%_45%]">
            <div>
              <h1 className="editorial-display">{forest.forest}</h1>
              <p className="mt-4 text-lg font-medium text-[var(--color-forest)]">
                {forest.shortInfo}
              </p>
              <p className="editorial-body mt-5">{forest.detailInfo}</p>

              {linkedSpecies.length > 0 && (
                <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-forest)]">
                    İLİŞKİLİ ODAK AĞAÇ TÜRLERİ
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {linkedSpecies.map(({ species, link }) => (
                      <Link
                        key={species.id}
                        href={`/turler/${species.id}`}
                        className="border border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-3.5 py-2 text-xs text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
                      >
                        <span className="font-medium">{species.commonName}</span>
                        <span className="ml-2 font-mono text-[10px] text-[var(--color-ink-subtle)]">
                          · {getRelationTypeLabel(link.relationType)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                  EKOSİSTEM &amp; VERİ DOĞRULAMA NOTU
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {forest.coordinateClaim.methodologyNote ??
                    "Resmi CBS sınır ve konum verisi kullanılmaktadır."}{" "}
                  {forest.areaClaim.uncertaintyNote}
                </p>
              </div>
            </div>

            <div>
              <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    KONUM
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {forest.city}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    BAŞLICA TÜRLER
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {forest.species}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    ALAN ({getVerificationBadgeLabel(forest.areaClaim.status).toUpperCase()})
                  </dt>
                  <dd className="text-right text-sm font-semibold text-[var(--color-forest)]">
                    {forest.area}{" "}
                    <span className="font-mono text-[10px] font-normal text-[var(--color-ink-subtle)]">
                      ({getBoundaryTypeLabel(boundaryType)})
                    </span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    RAKIM ({getVerificationBadgeLabel(forest.elevationClaim.status).toUpperCase()})
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--color-forest)]">
                    {forest.elevation}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    İKLİM ({getVerificationBadgeLabel(forest.climateClaim.status).toUpperCase()})
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {forest.climate}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/ormanlar#karsilastir"
                  className="border border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
                >
                  BAŞKA BİR ORMANLA KARŞILAŞTIR →
                </Link>
              </div>
            </div>
          </div>

          <nav
            aria-label="Diğer ormanlar"
            className="mt-16 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 font-mono text-[11px] tracking-[0.14em]"
          >
            <Link
              href={`/ormanlar/${prevForest.id}`}
              className="text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
            >
              ← {prevForest.forest}
            </Link>
            <Link
              href={`/ormanlar/${nextForest.id}`}
              className="text-right text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
            >
              {nextForest.forest} →
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
