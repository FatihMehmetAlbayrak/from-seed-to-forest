import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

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
    <html
      lang="tr"
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="bg-[var(--color-paper)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-forest)] selection:text-[var(--color-paper)]">
        {children}
      </body>
    </html>
  );
}
