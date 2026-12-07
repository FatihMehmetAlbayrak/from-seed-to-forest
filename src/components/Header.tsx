"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Atlas" },
  { href: "/ormanlar", label: "Ormanlar" },
  { href: "/turler", label: "Ağaç Türleri" },
  { href: "/ekosistem", label: "Ekosistem & İklim" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-paper)]/92 backdrop-blur-md">
      <div className="editorial-container flex items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--color-ink)] whitespace-nowrap"
        >
          ORMAN ATLASI.
        </Link>

        <nav
          aria-label="Ana navigasyon"
          className="flex items-center gap-4 text-xs text-[var(--color-ink-muted)] sm:gap-7 sm:text-sm overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap border-b py-0.5 transition-colors ${
                  isActive
                    ? "border-[var(--color-forest)] font-medium text-[var(--color-forest)]"
                    : "border-transparent hover:text-[var(--color-forest)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
