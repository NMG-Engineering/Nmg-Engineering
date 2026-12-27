import {
  BatteryCharging,
  Cable,
  Droplets,
  Gauge,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";

const ICON_MAP = {
  Sun,
  Zap,
  Wrench,
  Droplets,
  Cable,
  ShieldCheck,
  BatteryCharging,
  Gauge,
} as const;

interface ServiceIconProps extends Omit<LucideProps, "name"> {
  name?: string | null;
}

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  const Icon =
    (name && name in ICON_MAP ? ICON_MAP[name as keyof typeof ICON_MAP] : null) ??
    Sun;
  return <Icon {...props} />;
}
