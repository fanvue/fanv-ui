import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      {
        d: "M4.227 12.359a.5.5 0 0 1-.353-.141.47.47 0 0 1 0-.678l7.54-7.239a.52.52 0 0 1 .706 0 .47.47 0 0 1 0 .679l-7.54 7.238a.48.48 0 0 1-.353.14",
      },
      {
        d: "M11.773 10.637a.494.494 0 0 1-.5-.48V5.12H6.027a.494.494 0 0 1-.5-.48c0-.262.226-.48.5-.48h5.746c.274 0 .5.218.5.48v5.517c0 .262-.226.48-.5.48",
      },
    ],
  },
  24: {
    outlined: [
      {
        d: "M6.34 18.538a.76.76 0 0 1-.53-.211.704.704 0 0 1 0-1.018L17.12 6.452a.777.777 0 0 1 1.06 0c.29.278.29.739 0 1.017L6.87 18.327a.73.73 0 0 1-.53.211",
      },
      {
        d: "M17.66 15.955c-.41 0-.75-.326-.75-.72V7.68H9.04c-.41 0-.75-.326-.75-.72s.34-.72.75-.72h8.62c.41 0 .75.326.75.72v8.275c0 .394-.34.72-.75.72",
      },
    ],
  },
  32: {
    outlined: [
      {
        d: "M8.454 24.718a1 1 0 0 1-.707-.282.94.94 0 0 1 0-1.357l15.08-14.477a1.036 1.036 0 0 1 1.413 0 .94.94 0 0 1 0 1.357L9.16 24.436a.97.97 0 0 1-.706.282",
      },
      {
        d: "M23.547 21.274c-.547 0-1-.436-1-.96V10.24H12.053c-.546 0-1-.435-1-.96s.454-.96 1-.96h11.494c.546 0 1 .435 1 .96v11.034c0 .524-.454.96-1 .96",
      },
    ],
  },
};

/** Props for {@link ArrowLinkIcon}. See {@link BaseIconProps} for the shared shape. */
export type ArrowLinkIconProps = BaseIconProps;

/**
 * Arrow Link icon. Renders at sizes 16, 24, or 32 px.
 *
 * @example
 * ```tsx
 * <ArrowLinkIcon size={24} />
 * ```
 */
export const ArrowLinkIcon = React.forwardRef<SVGSVGElement, ArrowLinkIconProps>((props, ref) => (
  <BaseIcon ref={ref} variants={VARIANTS} {...props} />
));

ArrowLinkIcon.displayName = "ArrowLinkIcon";
