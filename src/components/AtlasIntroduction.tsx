import { ATLAS_METADATA } from "@/data/forests";
import TurkeyMap from "./TurkeyMap";

export default function AtlasIntroduction() {
  return (
    <section
      id="kesfet"
      className="relative w-full bg-[var(--color-paper)] pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <div className="editorial-container">
        {/* Editorial Opening Title */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[var(--color-marker)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-marker)]" />
            TÜRKİYE ORMAN ATLASI
          </div>

          <h1 className="editorial-display mt-3">
            Büyük Ormanlar &amp; Yaşam Döngüsü
          </h1>

          <p className="editorial-body mt-3">
            Anadolu ve Trakya’daki başlıca orman ekosistemlerini harita üzerinde
            keşfedin; ardından bir tohumun ağaca dönüşümüne tanıklık edin.
          </p>
        </div>

        {/* Centered Turkey Map */}
        <div className="mt-8 md:mt-10">
          <TurkeyMap />
        </div>

        {/* Minimal Coordinates & Sample Data Notice */}
        <div className="mx-auto mt-3 flex max-w-5xl flex-col items-center justify-between gap-2 text-center font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)] sm:flex-row sm:text-left">
          <span>
            {ATLAS_METADATA.coordinateBounds} · {ATLAS_METADATA.borderSource}
          </span>
          <span>{ATLAS_METADATA.dataNotice}</span>
        </div>
      </div>
    </section>
  );
}
