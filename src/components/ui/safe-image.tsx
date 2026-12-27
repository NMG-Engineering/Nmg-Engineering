"use client";

import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafeImageProps extends ImageProps {
  fallbackClassName?: string;
}

/**
 * Wraps next/image with an accessible visual fallback if loading fails.
 */
export function SafeImage({
  alt,
  className,
  fallbackClassName,
  onError,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || "Image unavailable"}
        data-image-fallback="true"
        className={cn(
          "flex size-full flex-col items-center justify-center gap-2 bg-muted p-4 text-center text-muted-foreground",
          fallbackClassName,
          className,
        )}
      >
        <ImageOff className="size-8 text-muted-foreground" aria-hidden="true" />
        <span className="type-caption max-w-xs">{alt || "Image unavailable"}</span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...props}
    />
  );
}
