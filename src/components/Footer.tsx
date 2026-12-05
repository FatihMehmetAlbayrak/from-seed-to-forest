import { ATLAS_METADATA } from "@/data/forests";

export default function Footer() {
  return (
    <footer
      id="hakkinda"
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-secondary)]/55 py-14 md:py-16"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col justify-between gap-8 px-5 md:flex-row md:items-end md:px-10">
        <div className="max-w-lg">
          <div className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--text-primary)]">
            ORMAN ATLASI.
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Türkiye’nin büyük orman ekosistemlerini ve bir tohumun topraktan
            kanopiye uzanan büyüme yolculuğunu sade bir editoryal anlatımla
            sunan dijital doğa atlası.
          </p>
        </div>

        <div className="space-y-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--text-primary)]/55 md:text-right">
          <div>SINIR VERİSİ: {ATLAS_METADATA.borderSource} ({ATLAS_METADATA.projectionLabel})</div>
          <div>FAZ 01 · GÖRSEL TEMEL &amp; YERLEŞİM MİMARİSİ</div>
        </div>
      </div>
    </footer>
  );
}
