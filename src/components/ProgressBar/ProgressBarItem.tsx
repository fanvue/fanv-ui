import * as React from "react";
import { cn } from "@/utils/cn";

/** Colour mode for a progress bar item: brand green, theme-aware monochrome, or `"stepProgress"` (brand green filled, neutral border grey empty). */
export type ProgressBarItemVariant = "brand" | "mono" | "stepProgress";
/** Pill thickness: `"default"` (8px), `"small"` (4px) or `"thin"` (2px). */
export type ProgressBarItemSize = "default" | "small" | "thin";

export interface ProgressBarItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether this item is filled (completed). @default false */
  active?: boolean;
  /** Colour mode. @default "brand" */
  variant?: ProgressBarItemVariant;
  /** Pill thickness: `"default"` (8px), `"small"` (4px) or `"thin"` (2px). @default "default" */
  size?: ProgressBarItemSize;
}

const ACTIVE_COLOR: Record<ProgressBarItemVariant, string> = {
  brand: "bg-progress-bar-brand-active",
  mono: "bg-progress-bar-mono-active",
  stepProgress: "bg-progress-bar-brand-active",
};

const SIZE_CLASSES: Record<ProgressBarItemSize, string> = {
  default: "h-2",
  small: "h-1",
  thin: "h-0.5",
};

const INACTIVE_COLOR: Record<ProgressBarItemVariant, string> = {
  brand: "bg-progress-bar-brand-inactive",
  mono: "bg-progress-bar-mono-inactive",
  stepProgress: "bg-border-primary",
};

/**
 * A single rounded segment used to compose a stepped progress indicator. Render
 * a row of these (see {@link ProgressBarSteps}) to represent discrete steps.
 *
 * @example
 * ```tsx
 * <ProgressBarItem active variant="brand" />
 * ```
 */
export const ProgressBarItem = React.forwardRef<HTMLDivElement, ProgressBarItemProps>(
  ({ active = false, variant = "brand", size = "default", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full rounded-full",
        SIZE_CLASSES[size],
        active ? ACTIVE_COLOR[variant] : INACTIVE_COLOR[variant],
        className,
      )}
      {...props}
    />
  ),
);

ProgressBarItem.displayName = "ProgressBarItem";
