import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as React from "react";
import { cn } from "@/utils/cn";

/** Orientation of the divider line. */
export type DividerOrientation = "horizontal" | "vertical";

/** Visual weight of the divider line. */
export type DividerVariant = "default" | "strong";

export interface DividerProps
  extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {
  /** Optional centred label text. When provided, the divider renders as two lines with the label between them. */
  label?: string;
  /** Line weight: `strong` draws a 2px `border-strong` line, for major breaks such as "or" between sign-in methods. @default "default" */
  variant?: DividerVariant;
}

/**
 * A horizontal separator used to divide content sections. Optionally displays a
 * centred text label between two lines.
 *
 * @example
 * ```tsx
 * <Divider />
 * <Divider label="or" />
 * <Divider variant="strong" label="or" />
 * ```
 */
export const Divider = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  DividerProps
>(({ label, variant = "default", className, ...props }, ref) => {
  const line = variant === "strong" ? "h-0.5 bg-border-strong" : "h-px bg-border-primary";

  if (label !== undefined) {
    return (
      <div
        ref={ref}
        className={cn(
          "my-2 flex w-full items-center justify-center",
          variant === "strong" ? "gap-3" : "gap-2",
          className,
        )}
      >
        <SeparatorPrimitive.Root
          decorative
          orientation="horizontal"
          className={cn("flex-1", line)}
          {...props}
        />
        <span className="typography-body-small-14px-regular shrink-0 text-content-primary">
          {label}
        </span>
        <SeparatorPrimitive.Root
          decorative
          orientation="horizontal"
          className={cn("flex-1", line)}
        />
      </div>
    );
  }

  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative
      orientation="horizontal"
      className={cn("mx-auto my-2 w-full", line, className)}
      {...props}
    />
  );
});

Divider.displayName = "Divider";
