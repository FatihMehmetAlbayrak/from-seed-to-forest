import Link from "next/link";
import Header from "@/components/Header";
import AtlasIntroduction from "@/components/AtlasIntroduction";
import GrowthStory from "@/components/GrowthStory";
import Footer from "@/components/Footer";
import { NATIONAL_FOREST_STATS } from "@/data/ecosystem";

export default function HomePage() {
  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main>
        <AtlasIntroduction />

        {/* Editorial National Forest Summary Strip */}
        <section
          aria-label="Türkiye orman özeti"
          className="border-t border-[var(--color-border)] bg-[var(--color-sand-soft)] py-10 md:py-12"
        >
          <div className="editorial-container grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {NATIONAL_FOREST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-[var(--color-border)] pl-4"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-ink-subtle)]">
                  {stat.label}
                </div>
                <div className="mt-1.5 font-serif text-2xl text-[var(--color-ink)] sm:text-3xl">
                  {stat.value}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        <GrowthStory />

        {/* Editorial Portal Links to Multi-Page Sections */}
        <section
          aria-label="Atlas bölümleri"
          className="border-t border-[var(--color-border)] bg-[var(--color-paper)] py-16 md:py-20"
        >
          <div className="editorial-container">
            <div className="max-w-xl">
              <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-forest)]">
                ATLASI DERİNLEŞTİR
              </div>
              <h2 className="editorial-stage-title mt-2">
                Ekosistemler, Türler ve İklim
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-8 md:grid-cols-3">
              <Link
                href="/ormanlar"
                className="group block border-l border-[var(--color-border)] pl-5 transition-colors hover:border-[var(--color-forest)]"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
                  01 · COĞRAFYA &amp; KIYAS
                </div>
                <h3 className="mt-2 font-serif text-2xl text-[var(--color-ink)] group-hover:text-[var(--color-forest)]">
                  Ormanlar &amp; Karşılaştırma
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Bölgesel ekosistem rehberini inceleyin ve iki farklı ormanı
                  rakım, alan ve iklim açısından yan yana karşılaştırın.
                </p>
              </Link>

              <Link
                href="/turler"
                className="group block border-l border-[var(--color-border)] pl-5 transition-colors hover:border-[var(--color-forest)]"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
                  02 · BOTANİK KATALOG
                </div>
                <h3 className="mt-2 font-serif text-2xl text-[var(--color-ink)] group-hover:text-[var(--color-forest)]">
                  Başlıca Ağaç Türleri
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Kazdağı göknarından Toros sedirine endemik ve yerli türlerin
                  kozalak, kabuk ve yayılış profillerini keşfedin.
                </p>
              </Link>

              <Link
                href="/ekosistem"
                className="group block border-l border-[var(--color-border)] pl-5 transition-colors hover:border-[var(--color-forest)]"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-marker)]">
                  03 · DÖNGÜ &amp; HESAPLAMA
                </div>
                <h3 className="mt-2 font-serif text-2xl text-[var(--color-ink)] group-hover:text-[var(--color-forest)]">
                  Katmanlar, İklim &amp; Karbon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Dikey orman katmanlarını, dört mevsim fenolojisini, yangın
                  ekolojisini inceleyin ve karbon etkisini hesaplayın.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
