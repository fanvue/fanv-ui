import * as React from "react";
import { cn } from "@/utils/cn";
import type { IconProps } from "./types";

/** Tick from the Fanvue icon library on a 12x12 viewBox, for selected options and completed states */
export const CheckIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, ...props }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={cn("size-3", className)}
      {...props}
    >
      <path
        d="m2.5 6 2.5 2.5 4.75-4.75"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
);

CheckIcon.displayName = "CheckIcon";
