import type { VerificationStatus } from "@/data/sources";
import VerificationBadge from "./VerificationBadge";

interface DataUnavailableProps {
  title: string;
  description?: string;
  status?: VerificationStatus;
}

export default function DataUnavailable({
  title,
  description,
  status = "unverified",
}: DataUnavailableProps) {
  return (
    <div className="border-l-2 border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] font-medium text-[var(--color-ink)]">
          {title}
        </span>
        <VerificationBadge status={status} />
      </div>
      {description && (
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
