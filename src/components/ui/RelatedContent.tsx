import Link from "next/link";
import type { VerificationStatus } from "@/data/sources";
import VerificationBadge from "./VerificationBadge";

export interface RelatedContentItem {
  id: string;
  href: string;
  label: string;
  meta?: string;
  status?: VerificationStatus;
}

interface RelatedContentProps {
  title: string;
  items: RelatedContentItem[];
}

export default function RelatedContent({
  title,
  items,
}: RelatedContentProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label={title}
      className="border-t border-[var(--color-border)] pt-6"
    >
      <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-forest)]">
        {title.toLocaleUpperCase("tr-TR")}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-3.5 py-2 text-xs text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-forest)]"
          >
            <span className="font-medium">{item.label}</span>
            {item.meta && (
              <span className="font-mono text-[10px] text-[var(--color-ink-subtle)]">
                · {item.meta}
              </span>
            )}
            {item.status && <VerificationBadge status={item.status} />}
          </Link>
        ))}
      </div>
    </section>
  );
}
