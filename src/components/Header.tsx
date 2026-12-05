"use client";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        <a
          href="#kesfet"
          className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--text-primary)] whitespace-nowrap"
        >
          ORMAN ATLASI.
        </a>

        <nav
          aria-label="Ana navigasyon"
          className="flex items-center gap-4 text-xs text-[var(--text-primary)]/75 sm:gap-7 sm:text-sm"
        >
          <a
            href="#kesfet"
            className="transition-colors hover:text-[var(--forest-green)] whitespace-nowrap"
          >
            Keşfet
          </a>
          <a
            href="#yasam-dongusu"
            className="transition-colors hover:text-[var(--forest-green)] whitespace-nowrap"
          >
            Yaşam Döngüsü
          </a>
          <a
            href="#hakkinda"
            className="transition-colors hover:text-[var(--forest-green)] whitespace-nowrap"
          >
            Hakkında
          </a>
        </nav>
      </div>
    </header>
  );
}
