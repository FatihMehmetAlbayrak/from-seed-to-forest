import { ATLAS_METADATA } from "@/data/forests";
import TurkeyMap from "./TurkeyMap";

export default function AtlasIntroduction() {
  return (
    <section
      id="kesfet"
      className="relative w-full bg-[var(--bg-paper)] pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 md:px-10">
        {/* Editorial Opening Title */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[var(--accent-red)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-red)]" />
            TÜRKİYE ORMAN ATLASI
          </div>

          <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            Büyük Ormanlar &amp; Yaşam Döngüsü
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Anadolu ve Trakya’daki başlıca orman ekosistemlerini harita üzerinde
            keşfedin; ardından bir tohumun ağaca dönüşümüne tanıklık edin.
          </p>
        </div>

        {/* Centered Turkey Map */}
        <div className="mt-8 md:mt-10">
          <TurkeyMap />
        </div>

        {/* Minimal Coordinates & Sample Data Notice */}
        <div className="mx-auto mt-3 flex max-w-5xl flex-col items-center justify-between gap-2 text-center font-mono text-[10px] tracking-[0.14em] text-[var(--text-primary)]/45 sm:flex-row sm:text-left">
          <span>
            {ATLAS_METADATA.coordinateBounds} · {ATLAS_METADATA.borderSource}
          </span>
          <span>{ATLAS_METADATA.dataNotice}</span>
        </div>
      </div>
    </section>
  );
}
