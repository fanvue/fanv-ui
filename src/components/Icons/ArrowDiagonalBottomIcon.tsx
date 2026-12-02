import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [{ d: "m4 4.333 7.547 7.239m0-5.517v5.517H5.8", sw: 1 }],
    filled: [{ d: "m4 4.333 7.547 7.239m-.001-5.517v5.517H5.8", sw: 1 }],
  },
  24: {
    outlined: [{ d: "m6 6.5 11.32 10.858m0-8.275v8.275H8.7", sw: 1.5 }],
  },
  32: {
    outlined: [{ d: "m8 8.667 15.093 14.477m0-11.034v11.034H11.6", sw: 2 }],
  },
};

/** Props for {@link ArrowDiagonalBottomIcon}. See {@link BaseIconProps} for the shared shape. */
export type ArrowDiagonalBottomIconProps = BaseIconProps;

/**
 * Arrow Diagonal Bottom icon. Renders at sizes 16, 24, or 32 px with outlined and filled variants.
 *
 * @example
 * ```tsx
 * <ArrowDiagonalBottomIcon size={24} filled />
 * ```
 */
export const ArrowDiagonalBottomIcon = React.forwardRef<
  SVGSVGElement,
  ArrowDiagonalBottomIconProps
>((props, ref) => <BaseIcon ref={ref} variants={VARIANTS} {...props} />);

ArrowDiagonalBottomIcon.displayName = "ArrowDiagonalBottomIcon";
