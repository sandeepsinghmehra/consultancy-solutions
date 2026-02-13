import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SkeletonProps = HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md border border-white/10 bg-gradient-to-r from-white/5 via-white/10 to-white/5",
        className
      )}
      {...props}
    />
  );
}
