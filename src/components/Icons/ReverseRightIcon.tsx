import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      { d: "m11.587 2.36 3.08 3.073-3.08 3.08", sw: 1.5 },
      {
        d: "M14.667 5.432H5.433a4.1 4.1 0 0 0-2.9 1.2 4.11 4.11 0 0 0 0 5.8 4.1 4.1 0 0 0 2.9 1.2h5.127",
        sw: 1.5,
      },
    ],
  },
  24: {
    outlined: [
      { d: "M17.38 3.54 22 8.15l-4.62 4.62", sw: 1.5 },
      {
        d: "M22 8.148H8.15c-1.63 0-3.2.65-4.35 1.8a6.16 6.16 0 0 0-1.8 4.35c0 1.63.65 3.2 1.8 4.35a6.16 6.16 0 0 0 4.35 1.8h7.69",
        sw: 1.5,
      },
    ],
  },
  32: {
    outlined: [
      { d: "m23.173 4.719 6.16 6.146-6.16 6.16", sw: 1.5 },
      {
        d: "M29.333 10.865H10.867a8.22 8.22 0 0 0-5.8 2.4 8.22 8.22 0 0 0-2.4 5.8c0 2.173.866 4.266 2.4 5.8a8.22 8.22 0 0 0 5.8 2.4H21.12",
        sw: 1.5,
      },
    ],
  },
};

/** Props for {@link ReverseRightIcon}. See {@link BaseIconProps} for the shared shape. */
export type ReverseRightIconProps = BaseIconProps;

/**
 * Reverse Right icon. Renders at sizes 16, 24, or 32 px.
 *
 * @example
 * ```tsx
 * <ReverseRightIcon size={24} />
 * ```
 */
export const ReverseRightIcon = React.forwardRef<SVGSVGElement, ReverseRightIconProps>(
  (props, ref) => <BaseIcon ref={ref} variants={VARIANTS} {...props} />,
);

ReverseRightIcon.displayName = "ReverseRightIcon";
