import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      { d: "m5 6 3-3 3 3", sw: 1.2 },
      { d: "m11 10-3 3-3-3", sw: 1.2, op: 0.56 },
    ],
  },
  24: {
    outlined: [
      { d: "M7.5 9 12 4.5 16.5 9", sw: 1.5 },
      { d: "M16.5 15 12 19.5 7.5 15", sw: 1.5, op: 0.56 },
    ],
  },
  32: {
    outlined: [
      { d: "m10 12 6-6 6 6", sw: 2 },
      { d: "m22 20-6 6-6-6", sw: 2, op: 0.56 },
    ],
  },
};

/** Props for {@link ArrowSortUpIcon}. See {@link BaseIconProps} for the shared shape. */
export type ArrowSortUpIconProps = BaseIconProps;

/**
 * Arrow Sort Up icon. Renders at sizes 16, 24, or 32 px.
 *
 * @example
 * ```tsx
 * <ArrowSortUpIcon size={24} />
 * ```
 */
export const ArrowSortUpIcon = React.forwardRef<SVGSVGElement, ArrowSortUpIconProps>(
  (props, ref) => <BaseIcon ref={ref} variants={VARIANTS} {...props} />,
);

ArrowSortUpIcon.displayName = "ArrowSortUpIcon";
