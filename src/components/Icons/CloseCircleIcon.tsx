import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      { d: "M8 1.333a6.667 6.667 0 1 0 0 13.334A6.667 6.667 0 1 0 8 1.333z", sw: 1 },
      { d: "M9.886 6.115 8 8 6.114 9.886", sw: 1 },
      { d: "M6.114 6.115 8 8l1.885 1.886", sw: 1 },
    ],
    filled: [
      { d: "M8 1.333a6.667 6.667 0 1 0 0 13.334A6.667 6.667 0 1 0 8 1.333" },
      { d: "M9.886 6.115 8 8 6.114 9.886", sw: 1, ko: true },
      { d: "M6.114 6.115 8 8l1.885 1.886", sw: 1, ko: true },
    ],
  },
  24: {
    outlined: [
      { d: "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z", sw: 1.5 },
      { d: "M14.828 9.172 12 12l-2.828 2.83m0-5.658L12 12l2.829 2.829", sw: 1.5 },
    ],
    filled: [
      { d: "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20" },
      { d: "M14.828 9.172 12 12l-2.828 2.83m0-5.658L12 12l2.829 2.829", sw: 1.5, ko: true },
    ],
  },
  32: {
    outlined: [
      { d: "M16 2.667a13.333 13.333 0 1 0 0 26.666 13.333 13.333 0 1 0 0-26.666z", sw: 1.5 },
      { d: "M19.771 12.229 16 16l-3.771 3.771m0-7.542L16 16l3.771 3.771", sw: 1.5 },
    ],
    filled: [
      { d: "M16 2.667a13.333 13.333 0 1 0 0 26.666 13.333 13.333 0 1 0 0-26.666" },
      { d: "M19.771 12.229 16 16l-3.771 3.771m0-7.542L16 16l3.771 3.771", sw: 2, ko: true },
    ],
  },
};

/** Props for {@link CloseCircleIcon}. See {@link BaseIconProps} for the shared shape. */
export type CloseCircleIconProps = BaseIconProps;

/**
 * Close Circle icon. Renders at sizes 16, 24, or 32 px with outlined and filled variants.
 *
 * @example
 * ```tsx
 * <CloseCircleIcon size={24} filled />
 * ```
 */
export const CloseCircleIcon = React.forwardRef<SVGSVGElement, CloseCircleIconProps>(
  (props, ref) => <BaseIcon ref={ref} variants={VARIANTS} {...props} />,
);

CloseCircleIcon.displayName = "CloseCircleIcon";
