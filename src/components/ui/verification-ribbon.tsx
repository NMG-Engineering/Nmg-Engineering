import { AlertTriangle } from "lucide-react";

interface VerificationRibbonProps {
  pending: boolean;
  isProduction?: boolean;
  label?: string;
}

/**
 * Non-production integrity indicator shown on pending quantitative claims
 * or showcase cards awaiting owner confirmation in /admin/settings.
 */
export function VerificationRibbon({
  pending,
  isProduction = false,
  label = "Confirm before launch",
}: VerificationRibbonProps) {
  if (!pending || isProduction) {
    return null;
  }

  return (
    <span
      data-verify="pending"
      className="inline-flex w-fit items-center gap-1 rounded-md border border-amber-400 bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-950 shadow-2xs"
    >
      <AlertTriangle className="size-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
