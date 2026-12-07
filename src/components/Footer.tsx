import Link from "next/link";
import { ATLAS_METADATA } from "@/data/forests";

export default function Footer() {
  return (
    <footer
      id="hakkinda"
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-sand-soft)] py-14 md:py-16"
    >
      <div className="editorial-container flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-lg">
          <div className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--color-ink)]">
            ORMAN ATLASI.
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Türkiye’nin büyük orman ekosistemlerini, odak ağaç türlerini ve bir
            tohumun topraktan kanopiye uzanan yaşam döngüsünü editoryal bir
            anlatımla sunan dijital doğa atlası.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-[var(--color-ink)]">
            <Link href="/" className="hover:text-[var(--color-forest)]">
              ATLAS
            </Link>
            <Link href="/ormanlar" className="hover:text-[var(--color-forest)]">
              ORMANLAR &amp; KARŞILAŞTIRMA
            </Link>
            <Link href="/turler" className="hover:text-[var(--color-forest)]">
              AĞAÇ TÜRLERİ
            </Link>
            <Link href="/ekosistem" className="hover:text-[var(--color-forest)]">
              EKOSİSTEM &amp; İKLİM
            </Link>
          </div>
        </div>

        <div className="space-y-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink-subtle)] md:text-right">
          <div>
            SINIR VERİSİ: {ATLAS_METADATA.borderSource} (
            {ATLAS_METADATA.projectionLabel})
          </div>
          <div>TÜRKİYE ORMAN ATLASI · ÇOK SAYFALI DİJİTAL EDİSYON</div>
        </div>
      </div>
    </footer>
  );
}
