import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TREE_SPECIES } from "@/data/species";

export function generateStaticParams() {
  return TREE_SPECIES.map((sp) => ({ id: sp.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const sp = TREE_SPECIES.find((item) => item.id === id);
  if (!sp) return { title: "Tür Bulunamadı — ORMAN ATLASI" };
  return {
    title: `${sp.commonName} (${sp.latinName}) — ORMAN ATLASI`,
    description: sp.summary,
  };
}

export default async function SpeciesDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = TREE_SPECIES.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const sp = TREE_SPECIES[index];
  const prev = TREE_SPECIES[(index - 1 + TREE_SPECIES.length) % TREE_SPECIES.length];
  const next = TREE_SPECIES[(index + 1) % TREE_SPECIES.length];

  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main className="py-12 md:py-20">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4 font-mono text-[10px] tracking-[0.16em]">
            <Link
              href="/turler"
              className="text-[var(--color-ink-subtle)] hover:text-[var(--color-forest)]"
            >
              ← TÜM AĞAÇ TÜRLERİ
            </Link>
            <span className="text-[var(--color-marker)]">
              {sp.family.toUpperCase()} · {sp.endemism.toUpperCase()}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[55%_45%]">
            <div>
              <h1 className="editorial-display">{sp.commonName}</h1>
              <p className="mt-2 font-mono text-xs italic tracking-[0.08em] text-[var(--color-ink-subtle)]">
                {sp.latinName}
              </p>
              <p className="editorial-body mt-5">{sp.summary}</p>

              <div className="mt-10 space-y-6 border-t border-[var(--color-border)] pt-6">
                <div>
                  <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-forest)]">
                    GÖVDE &amp; KABUK
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {sp.botanicalNotes.bark}
                  </p>
                </div>
                <div>
                  <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-forest)]">
                    YAPRAK / İĞNE YAPISI
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {sp.botanicalNotes.foliage}
                  </p>
                </div>
                <div>
                  <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-forest)]">
                    KOZALAK / TOHUM
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {sp.botanicalNotes.coneOrFruit}
                  </p>
                </div>
                <div>
                  <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-forest)]">
                    EKOLOJİK ROL
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {sp.botanicalNotes.ecology}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    YAPRAK TİPİ
                  </dt>
                  <dd className="text-sm font-medium text-[var(--color-ink)]">
                    {sp.leafType}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    KORUMA DURUMU
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {sp.conservationStatus}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    RAKIM ARALIĞI
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--color-forest)]">
                    {sp.elevationRange}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    MAKSİMUM BOY
                  </dt>
                  <dd className="text-sm font-medium text-[var(--color-ink)]">
                    {sp.maxHeight}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    ORTALAMA ÖMÜR
                  </dt>
                  <dd className="text-sm font-medium text-[var(--color-ink)]">
                    {sp.lifespan}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    YILLIK KARBON TUTULUMU
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--color-forest)]">
                    ~{sp.carbonPerYearKg} kg CO₂
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[var(--color-ink-subtle)]">
                    BAŞLICA BÖLGELER
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--color-ink)]">
                    {sp.regions.join(", ")}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Link
                  href="/ekosistem#hesaplayici"
                  className="inline-block border border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)]"
                >
                  BU TÜRÜN KARBON ETKİSİNİ HESAPLA →
                </Link>
              </div>
            </div>
          </div>

          <nav
            aria-label="Diğer türler"
            className="mt-16 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 font-mono text-[11px] tracking-[0.14em]"
          >
            <Link
              href={`/turler/${prev.id}`}
              className="text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
            >
              ← {prev.commonName}
            </Link>
            <Link
              href={`/turler/${next.id}`}
              className="text-right text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]"
            >
              {next.commonName} →
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
