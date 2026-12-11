import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ForestLayersExplorer from "@/components/ForestLayersExplorer";
import SeasonalPhenology from "@/components/SeasonalPhenology";
import CarbonCalculator from "@/components/CarbonCalculator";
import RelatedContent from "@/components/ui/RelatedContent";
import SourcePanel from "@/components/ui/SourcePanel";
import { ECOLOGY_TOPICS } from "@/data/ecosystem";
import { getForestsForTopic, getSpeciesForTopic } from "@/data/relations";

export const metadata: Metadata = {
  title: "Ekosistem, İklim & Karbon — ORMAN ATLASI",
  description:
    "Ormanın dikey katmanları, dört mevsim fenolojisi, yangın ekolojisi, iklim etkisi ve karbon döngüsü çerçevesi.",
};

export default function EkosistemPage() {
  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main>
        <section className="border-b border-[var(--color-border)] py-12 md:py-16">
          <div className="editorial-container">
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] tracking-[0.24em] text-[var(--color-marker)]">
                EKOLOJİ &amp; İKLİM SİSTEMLERİ
              </div>
              <h1 className="editorial-display mt-3">
                Orman Nasıl Yaşar ve Direnir?
              </h1>
              <p className="editorial-body mt-3">
                Dikey katmanlardan mevsimsel döngüye, yangın sonrası doğal
                yenilenmeden karbon tutulumuna kadar orman ekosistemlerinin
                çalışma ilkeleri.
              </p>
            </div>
          </div>
        </section>

        <ForestLayersExplorer />
        <SeasonalPhenology />

        {/* Fire Ecology, Climate Change & Proper Reforestation */}
        <section
          id="iklim-restorasyon"
          aria-label="Yangın ekolojisi ve iklim değişikliği"
          className="border-t border-[var(--color-border)] bg-[var(--color-paper)] py-14 md:py-20"
        >
          <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-2">
            {ECOLOGY_TOPICS.map((topic) => {
              const relatedSpecies = getSpeciesForTopic(topic.id);
              const relatedForests = getForestsForTopic(topic.id);

              const relatedItems = [
                ...relatedSpecies.map((sp) => ({
                  id: `sp-${sp.id}`,
                  href: `/turler/${sp.id}`,
                  label: sp.commonName,
                  meta: "Tür",
                })),
                ...relatedForests.map((f) => ({
                  id: `f-${f.id}`,
                  href: `/ormanlar/${f.id}`,
                  label: f.forest,
                  meta: "Orman",
                })),
              ];

              return (
                <article
                  key={topic.id}
                  className="space-y-6 border-l border-[var(--color-border)] pl-6"
                >
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--color-marker)]">
                      {topic.tag}
                    </div>
                    <h2 className="mt-2 font-serif text-3xl text-[var(--color-ink)]">
                      {topic.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                      {topic.summary}
                    </p>
                  </div>

                  <dl className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
                    {topic.points.map((pt) => (
                      <div key={pt.label} className="py-3.5">
                        <dt className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--color-forest)]">
                          {pt.label.toLocaleUpperCase("tr-TR")}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {pt.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <RelatedContent
                    title="İlgili Türler ve Ormanlar"
                    items={relatedItems}
                  />

                  <SourcePanel sourceIds={topic.sourceIds ?? []} />
                </article>
              );
            })}
          </div>
        </section>

        <CarbonCalculator />
      </main>
      <Footer />
    </div>
  );
}
