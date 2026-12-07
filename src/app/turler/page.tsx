import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SpeciesCatalog from "@/components/SpeciesCatalog";

export const metadata: Metadata = {
  title: "Başlıca Ağaç Türleri — ORMAN ATLASI",
  description:
    "Türkiye ormanlarının temel iğne yapraklı ve geniş yapraklı ağaç türleri kataloğu.",
};

export default function TurlerPage() {
  return (
    <div className="min-h-svh bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main className="py-12 md:py-16">
        <div className="editorial-container">
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] tracking-[0.24em] text-[var(--color-marker)]">
              BOTANİK KATALOG
            </div>
            <h1 className="editorial-display mt-3">
              Türkiye’nin Odak Ağaç Türleri
            </h1>
            <p className="editorial-body mt-3">
              Endemik Kazdağı göknarından bin yıllık Toros sedirine, Anadolu
              orman ekosistemlerinin taşıyıcı türleri.
            </p>
          </div>

          <SpeciesCatalog />
        </div>
      </main>
      <Footer />
    </div>
  );
}
