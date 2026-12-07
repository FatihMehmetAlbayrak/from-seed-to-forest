interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export default function ProgressIndicator({
  current,
  total,
}: ProgressIndicatorProps) {
  return (
    <div
      className="flex items-center gap-3"
      aria-label={`Aşama ${current} / ${total}`}
    >
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }, (_, idx) => {
          const step = idx + 1;
          const isCompleted = step <= current;
          const isCurrent = step === current;
          return (
            <span
              key={step}
              className={`h-1 rounded-full transition-all ${
                isCurrent
                  ? "w-7 bg-[var(--color-forest)]"
                  : isCompleted
                  ? "w-3 bg-[var(--color-forest)]/45"
                  : "w-3 bg-[var(--color-sand)]"
              }`}
            />
          );
        })}
      </div>
      <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-ink-subtle)]">
        0{current} / 0{total}
      </span>
    </div>
  );
}
