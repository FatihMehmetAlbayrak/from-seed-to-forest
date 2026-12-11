import { CITATION_SOURCES, type CitationSource } from "@/data/sources";

interface SourcePanelProps {
  sourceIds: string[];
  title?: string;
  emptyMessage?: string;
}

export default function SourcePanel({
  sourceIds,
  title = "Bilimsel Kaynakça",
  emptyMessage = "Bu kayıt için henüz birincil bilimsel kaynak bağlanmamıştır; mevcut veriler ön kayıt veya tahmini referans niteliğindedir.",
}: SourcePanelProps) {
  const uniqueIds = Array.from(new Set(sourceIds));
  const sources = uniqueIds
    .map((id) => CITATION_SOURCES[id])
    .filter((s): s is CitationSource => s !== undefined);

  return (
    <section
      aria-label={title}
      className="border-t border-[var(--color-border)] pt-6"
    >
      <h2 className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-ink-subtle)]">
        {title.toLocaleUpperCase("tr-TR")}
      </h2>

      {sources.length === 0 ? (
        <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          {emptyMessage}
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {sources.map((src) => (
            <li
              key={src.id}
              className="border-l border-[var(--color-border)] pl-3.5 text-xs leading-relaxed text-[var(--color-ink-muted)]"
            >
              <div className="font-medium text-[var(--color-ink)]">
                {src.organizationOrAuthor} ({src.year}) — {src.title}
              </div>
              {src.methodology && (
                <div className="mt-0.5 text-[11px] text-[var(--color-ink-subtle)]">
                  Yöntem: {src.methodology}
                </div>
              )}
              {(src.doi || src.url) && (
                <div className="mt-1 font-mono text-[10px]">
                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-forest)] underline underline-offset-2"
                    >
                      {src.doi ? `DOI: ${src.doi}` : src.url}
                    </a>
                  ) : (
                    <span>DOI: {src.doi}</span>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
