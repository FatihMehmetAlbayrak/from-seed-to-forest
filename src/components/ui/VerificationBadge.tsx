import {
  getVerificationBadgeLabel,
  type VerificationStatus,
} from "@/data/sources";

interface VerificationBadgeProps {
  status: VerificationStatus;
  className?: string;
}

const STATUS_STYLES: Record<VerificationStatus, string> = {
  verified:
    "border-[var(--color-forest)]/45 bg-[var(--color-paper)] text-[var(--color-forest)]",
  estimated:
    "border-[var(--color-border-strong)] bg-[var(--color-sand-soft)] text-[var(--color-ink-muted)]",
  unverified:
    "border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink-subtle)]",
  missing:
    "border-[var(--color-marker)]/35 bg-[var(--color-paper)] text-[var(--color-marker)]",
};

export default function VerificationBadge({
  status,
  className = "",
}: VerificationBadgeProps) {
  return (
    <span
      className={`inline-flex items-center border px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-[0.06em] ${STATUS_STYLES[status]} ${className}`}
    >
      {getVerificationBadgeLabel(status)}
    </span>
  );
}
