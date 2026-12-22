import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      { d: "m4.413 2.36-3.08 3.073 3.08 3.08", sw: 1.5 },
      {
        d: "M1.333 5.432h9.234c1.086 0 2.133.434 2.9 1.2a4.11 4.11 0 0 1 0 5.8 4.1 4.1 0 0 1-2.9 1.2H5.44",
        sw: 1.5,
      },
    ],
  },
  24: {
    outlined: [
      { d: "M6.62 3.54 2 8.15l4.62 4.62", sw: 1.5 },
      {
        d: "M2 8.148h13.85c1.63 0 3.2.65 4.35 1.8a6.16 6.16 0 0 1 1.8 4.35c0 1.63-.65 3.2-1.8 4.35a6.16 6.16 0 0 1-4.35 1.8H8.16",
        sw: 1.5,
      },
    ],
  },
  32: {
    outlined: [
      { d: "m8.827 4.719-6.16 6.146 6.16 6.16", sw: 1.5 },
      {
        d: "M2.667 10.865h18.466c2.174 0 4.267.866 5.8 2.4a8.22 8.22 0 0 1 2.4 5.8 8.22 8.22 0 0 1-2.4 5.8 8.22 8.22 0 0 1-5.8 2.4H10.88",
        sw: 1.5,
      },
    ],
  },
};

/** Props for {@link ReverseLeftIcon}. See {@link BaseIconProps} for the shared shape. */
export type ReverseLeftIconProps = BaseIconProps;

/**
 * Reverse Left icon. Renders at sizes 16, 24, or 32 px.
 *
 * @example
 * ```tsx
 * <ReverseLeftIcon size={24} />
 * ```
 */
export const ReverseLeftIcon = React.forwardRef<SVGSVGElement, ReverseLeftIconProps>(
  (props, ref) => <BaseIcon ref={ref} variants={VARIANTS} {...props} />,
);

ReverseLeftIcon.displayName = "ReverseLeftIcon";
