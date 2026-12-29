import { cn } from "@/lib/utils";

export type StatusTone = "primary" | "warning" | "success" | "error";

const TONE_STYLES: Record<
  StatusTone,
  { pill: string; dot: string }
> = {
  primary: {
    pill: "bg-primary-soft text-on-primary-soft",
    dot: "bg-primary",
  },
  warning: {
    pill: "bg-warning-soft text-on-warning-soft",
    dot: "bg-warning",
  },
  success: {
    pill: "bg-success-soft text-on-success-soft",
    dot: "bg-success",
  },
  error: {
    pill: "bg-error-soft text-on-error-soft",
    dot: "bg-destructive",
  },
};

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
  className?: string;
}

export function StatusBadge({ label, tone, className }: StatusBadgeProps) {
  const styles = TONE_STYLES[tone];

  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap",
        styles.pill,
        className
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", styles.dot)}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
