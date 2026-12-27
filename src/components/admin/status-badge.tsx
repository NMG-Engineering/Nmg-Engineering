import { Badge } from "@/components/ui/badge";

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  new: {
    label: "New",
    className: "bg-primary text-primary-foreground",
  },
  contacted: {
    label: "Contacted",
    className: "bg-secondary text-secondary-foreground",
  },
  resolved: {
    label: "Resolved",
    className: "border-primary/40 bg-muted text-foreground",
  },
  spam: {
    label: "Spam",
    className: "bg-destructive text-destructive-foreground",
  },
};

export function EnquiryStatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const cfg = STATUS_MAP[key] ?? {
    label: status,
    className: "bg-muted text-foreground",
  };
  return <Badge className={cfg.className}>{cfg.label}</Badge>;
}
