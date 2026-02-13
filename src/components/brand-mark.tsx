"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
  priority?: boolean;
};

export function BrandMark({
  className,
  imageClassName,
  fallbackClassName,
  priority = false,
}: BrandMarkProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span
      className={cn(
        "inline-flex h-10 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-transparent",
        className
      )}
    >
      {!imageFailed ? (
        <Image
          src={siteConfig.branding.logoPath}
          alt={siteConfig.branding.logoAlt}
          width={80}
          height={40}
          priority={priority}
          unoptimized
          className={cn(
            "h-full w-full object-contain [image-rendering:auto] drop-shadow-[0_0_8px_rgba(59,130,246,0.35)]",
            imageClassName
          )}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span
          className={cn(
            "inline-flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/90 via-violet-500/90 to-cyan-400/90 text-sm font-semibold text-white",
            fallbackClassName
          )}
        >
          {siteConfig.logoMark}
        </span>
      )}
    </span>
  );
}
