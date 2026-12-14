import * as React from "react";
import { cn } from "../../utils/cn";

const COLUMNS = 10;
const ROWS = 13;
const CELL_COUNT = COLUMNS * ROWS;
const BUILD_MS = 1200;
const SHADES = [
  "bg-brand-primary-default/25",
  "bg-brand-primary-default/55",
  "bg-brand-primary-default",
];

const CELLS = (() => {
  const order = Array.from({ length: CELL_COUNT }, (_, index) => index);
  let seed = 7;
  for (let index = order.length - 1; index > 0; index--) {
    seed = (seed * 16807) % 2147483647;
    const swap = seed % (index + 1);
    const current = order[index];
    const picked = order[swap];
    if (current !== undefined && picked !== undefined) {
      order[index] = picked;
      order[swap] = current;
    }
  }
  return order.map((turn, index) => ({
    id: index,
    delayMs: Math.round((turn / CELL_COUNT) * BUILD_MS),
    shade: SHADES[(index * 7 + turn) % SHADES.length],
  }));
})();

export interface PixelLoaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name of the progress bar, such as "Uploading media". */
  label: string;
  /**
   * How much is done, 0 to 100, announced to assistive tech rounded down and clamped to
   * that range; the pixels loop regardless. Leave it unset while the work has no known
   * progress, such as media processing. A value that isn't a finite number counts as unset.
   */
  value?: number;
}

/**
 * A media tile's loading state: a 10 × 13 grid of brand-green pixels, in three
 * strengths, that build up over 1.2s in a scattered order (the same on every render),
 * hold, then dissolve, on a 3s loop. It fills its positioned parent on Surface
 * Secondary, so a 100 × 130 tile gets 10px pixels. With reduced motion the pixels
 * show still and pulse together, over a surface that stays opaque.
 *
 * @example
 * ```tsx
 * <div className="relative h-32.5 w-25 overflow-hidden rounded-md">
 *   <PixelLoader label="Uploading media" value={40} />
 * </div>
 * ```
 */
export const PixelLoader = React.forwardRef<HTMLDivElement, PixelLoaderProps>(
  ({ label, value, className, ...props }, ref) => {
    const hasValue = value !== undefined && Number.isFinite(value);
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={label}
        aria-valuemin={hasValue ? 0 : undefined}
        aria-valuemax={hasValue ? 100 : undefined}
        aria-valuenow={hasValue ? Math.min(100, Math.max(0, Math.floor(value))) : undefined}
        className={cn("absolute inset-0 bg-surface-secondary", className)}
        {...props}
      >
        <div
          data-slot="pixel-loader-grid"
          className="grid size-full grid-cols-10 grid-rows-[repeat(13,minmax(0,1fr))] motion-reduce:animate-pixel-loader-pulse"
        >
          {CELLS.map((cell) => (
            <span
              key={cell.id}
              aria-hidden="true"
              data-slot="pixel-loader-cell"
              className={cn("m-px animate-pixel-loader-build rounded-3xs", cell.shade)}
              style={{ animationDelay: `${cell.delayMs}ms` }}
            />
          ))}
        </div>
      </div>
    );
  },
);

PixelLoader.displayName = "PixelLoader";
