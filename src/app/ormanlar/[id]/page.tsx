import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VerificationBadge from "@/components/ui/VerificationBadge";
import SourcePanel from "@/components/ui/SourcePanel";
import RelatedContent from "@/components/ui/RelatedContent";
import { FORESTS } from "@/data/forests";
import {
  getRelationTypeLabel,
  getSpeciesForForest,
} from "@/data/relations";
import { getBoundaryTypeLabel } from "@/data/sources";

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

  const allSourceIds = [
    ...forest.areaClaim.sourceIds,
    ...forest.elevationClaim.sourceIds,
    ...forest.climateClaim.sourceIds,
    ...forest.coordinateClaim.sourceIds,
  ];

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
            <div className="flex flex-wrap items-center gap-2 text-[var(--color-marker)]">
              <span>
                {forest.city.toLocaleUpperCase("tr-TR")} ·{" "}
                {forest.lat.toFixed(2)}°N, {forest.lon.toFixed(2)}°E
              </span>
              <VerificationBadge status={forest.coordinateClaim.status} />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[55%_45%]">
            <div className="space-y-8">
              <div>
                <h1 className="editorial-display">{forest.forest}</h1>
                <p className="mt-4 text-lg font-medium text-[var(--color-forest)]">
                  {forest.shortInfo}
                </p>
                <p className="editorial-body mt-5">{forest.detailInfo}</p>
              </div>

              <RelatedContent
                title="İlişkili Odak Ağaç Türleri"
                items={linkedSpecies.map(({ species, link }) => ({
                  id: species.id,
                  href: `/turler/${species.id}`,
                  label: species.commonName,
                  meta: getRelationTypeLabel(link.relationType),
                  status: link.status,
                }))}
              />

              <SourcePanel
                sourceIds={allSourceIds}
                emptyMessage={`${forest.coordinateClaim.methodologyNote ?? ""} ${forest.areaClaim.uncertaintyNote ?? ""}`.trim()}
              />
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
                  <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    <span>ALAN</span>
                    <VerificationBadge status={forest.areaClaim.status} />
                  </dt>
                  <dd className="text-right text-sm font-semibold text-[var(--color-forest)]">
                    {forest.area}{" "}
                    <span className="font-mono text-[10px] font-normal text-[var(--color-ink-subtle)]">
                      ({getBoundaryTypeLabel(boundaryType)})
                    </span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    <span>RAKIM</span>
                    <VerificationBadge status={forest.elevationClaim.status} />
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--color-forest)]">
                    {forest.elevation}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    <span>İKLİM</span>
                    <VerificationBadge status={forest.climateClaim.status} />
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {forest.climate}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/ormanlar#karsilastir"
                  className="inline-flex min-h-[44px] items-center border border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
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
