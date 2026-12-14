import * as React from "react";
import { cn } from "@/utils/cn";
import type { IconProps } from "./types";

/**
 * X (formerly Twitter) logo. Inherits `currentColor`; size it with a class.
 *
 * @example
 * ```tsx
 * <XIcon className="size-5" />
 * ```
 */
export const XIcon = React.forwardRef<SVGSVGElement, IconProps>(({ className, ...props }, ref) => {
  return (
    <svg
      ref={ref}
      viewBox="0 -0.4595 14.3341 14.3341"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
      {...props}
    >
      <path
        fill="currentColor"
        d="M0.034476 0L5.56867 7.3991L0 13.4151H1.25365L6.12949 8.14826L10.0687 13.4151H14.3341L8.48879 5.59978L13.6724 0H12.4187L7.92881 4.85062L4.30073 0H0.0353073H0.034476ZM1.87752 0.923207H3.8366L12.4894 12.4919H10.5303L1.87752 0.923207Z"
      />
    </svg>
  );
});

XIcon.displayName = "XIcon";
