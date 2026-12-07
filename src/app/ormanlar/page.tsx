import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ForestComparison from "@/components/ForestComparison";
import { FORESTS } from "@/data/forests";

export const metadata: Metadata = {
  title: "Ormanlar & Ekosistem Karşılaştırması — ORMAN ATLASI",
  description:
    "Türkiye’nin başlıca orman ekosistemleri, bölgesel özellikleri ve yan yana karşılaştırma aracı.",
};

export default function OrmanlarPage() {
  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main>
        <section className="py-12 md:py-16">
          <div className="editorial-container">
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] tracking-[0.24em] text-[var(--color-marker)]">
                BÖLGESEL EKOSİSTEM REHBERİ
              </div>
              <h1 className="editorial-display mt-3">
                Türkiye’nin Büyük Ormanları
              </h1>
              <p className="editorial-body mt-3">
                Marmara’nın yapraklı ormanlarından Doğu Karadeniz’in ılıman
                yağmur vadilerine ve Toroslar’ın sedir kuşaklarına uzanan 12
                odak ekosistem.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-10 md:grid-cols-2 lg:grid-cols-3">
              {FORESTS.map((forest, idx) => (
                <article
                  key={forest.id}
                  className="flex flex-col justify-between border-l border-[var(--color-border)] pl-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[var(--color-marker)]">
                      <span>
                        {String(idx + 1).padStart(2, "0")} · {forest.city}
                      </span>
                      <span className="text-[var(--color-ink-subtle)]">
                        {forest.area}
                      </span>
                    </div>

                    <h2 className="mt-2 font-serif text-2xl text-[var(--color-ink)]">
                      <Link
                        href={`/ormanlar/${forest.id}`}
                        className="hover:text-[var(--color-forest)]"
                      >
                        {forest.forest}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {forest.shortInfo}
                    </p>
                  </div>

                  <dl className="mt-5 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] text-xs">
                    <div className="flex justify-between gap-3 py-2">
                      <dt className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                        RAKIM
                      </dt>
                      <dd className="font-medium text-[var(--color-forest)]">
                        {forest.elevation}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2">
                      <dt className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                        İKLİM
                      </dt>
                      <dd className="text-right text-[var(--color-ink)]">
                        {forest.climate}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-3">
                    <Link
                      href={`/ormanlar/${forest.id}`}
                      className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--color-forest)] hover:underline"
                    >
                      PROFİLİ İNCELE →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ForestComparison />
      </main>
      <Footer />
    </div>
  );
}
