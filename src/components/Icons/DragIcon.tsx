import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      {
        d: "M6.5 3.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m3.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m-4.5 2.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m4.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m-4.5 4.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m4.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5",
      },
    ],
  },
  24: {
    outlined: [
      {
        d: "M9.75 5.625a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0m5.625 1.125a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25m-6.75 4.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25m6.75 0a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25m-6.75 6.375a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25m6.75 0a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25",
      },
    ],
  },
  32: {
    outlined: [
      {
        d: "M13 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M20.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m-9 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-9 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3",
      },
    ],
  },
};

/** Props for {@link DragIcon}. See {@link BaseIconProps} for the shared shape. */
export type DragIconProps = BaseIconProps;

/**
 * Drag icon. Renders at sizes 16, 24, or 32 px.
 *
 * @example
 * ```tsx
 * <DragIcon size={24} />
 * ```
 */
export const DragIcon = React.forwardRef<SVGSVGElement, DragIconProps>((props, ref) => (
  <BaseIcon ref={ref} variants={VARIANTS} {...props} />
));

DragIcon.displayName = "DragIcon";
