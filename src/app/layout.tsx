import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORMAN ATLASI — Türkiye Ormanları & Yaşam Döngüsü",
  description:
    "Türkiye'nin büyük ormanlarını keşfetmeye ve bir tohumun ağaca dönüşümünü anlatmaya yönelik interaktif dijital doğa atlası.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="bg-[var(--bg-paper)] text-[var(--text-primary)] antialiased selection:bg-[var(--forest-green)] selection:text-[var(--bg-paper)]">
        {children}
      </body>
    </html>
  );
}
