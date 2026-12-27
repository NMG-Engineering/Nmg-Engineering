import Image from "next/image";
import { cn } from "@/lib/utils";

const LOGO_ASPECT_RATIO = 478 / 192;

export interface NmgLogoProps {
  variant?: "default" | "plate";
  height?: number;
  priority?: boolean;
  className?: string;
}

/**
 * Official NMG Engineering Solutions Pvt. Ltd. logo component.
 * Uses the authentic company logo bitmap without modification and supports a white
 * rounded container plate ("plate") for high legibility over dark navy surfaces.
 */
export function NmgLogo({
  variant = "default",
  height = 36,
  priority = false,
  className,
}: NmgLogoProps) {
  const width = Math.round(height * LOGO_ASPECT_RATIO);
  const src =
    variant === "plate"
      ? "/images/logo/nmg-logo.png"
      : "/images/logo/nmg-logo-transparent.png";

  const image = (
    <Image
      src={src}
      alt="NMG Engineering Solutions Pvt. Ltd."
      width={width}
      height={height}
      priority={priority}
      unoptimized
      style={{ height: `${height}px`, width: "auto" }}
      className="block shrink-0 object-contain"
    />
  );

  if (variant === "plate") {
    return (
      <span
        data-logo-plate="true"
        className={cn(
          "inline-flex shrink-0 items-center rounded-xl border border-black/5 bg-white px-2.5 py-1 shadow-sm",
          className,
        )}
      >
        {image}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      {image}
    </span>
  );
}
