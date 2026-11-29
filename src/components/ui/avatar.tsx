"use client";

import * as React from "react";
import { User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeVariants: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
};

const textSizes: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "text-[11px]",
  md: "text-xs",
  lg: "text-sm",
  xl: "text-base",
};

const iconSizes: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-6 w-6",
};

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, size = "md", fallback, ...props }, ref) => {
    const resolvedSize = size ?? "md";
    // Show the image when a src exists; fall back to initials/icon when
    // the src is missing or the image fails to load.
    const [imgError, setImgError] = React.useState(false);
    React.useEffect(() => {
      setImgError(false);
    }, [src]);
    const showImage = !!src && !imgError;

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-full overflow-hidden border border-border bg-surface-muted",
          sizeVariants[resolvedSize],
          className
        )}
        {...props}
      >
        {showImage ? (
          <img
            src={src ?? undefined}
            alt={alt ?? ""}
            className="aspect-square h-full w-full object-cover"
            decoding="async"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : typeof fallback === "string" && fallback ? (
          <span
            className={cn(
              "font-semibold text-text-muted",
              textSizes[resolvedSize]
            )}
          >
            {fallback}
          </span>
        ) : (
          <UserIcon className={cn("text-text-muted", iconSizes[resolvedSize])} />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar };
