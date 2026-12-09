import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      {
        d: "M8.5 14.5h-1c-2.828 0-4.243 0-5.121-.879C1.5 12.743 1.5 11.328 1.5 8.5v-1c0-2.828 0-4.243.879-5.121C3.257 1.5 4.672 1.5 7.5 1.5h1c2.828 0 4.243 0 5.121.879.879.878.879 2.293.879 5.121v1c0 2.828 0 4.243-.879 5.121-.878.879-2.293.879-5.121.879Zm2.5-3v-7",
        sw: 1.3,
      },
    ],
    filled: [
      { d: "M4.5 1.5h7a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h-7a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3z" },
      { d: "M11 11.5v-7", sw: 1, ko: true },
    ],
  },
  24: {
    outlined: [
      {
        d: "M13.75 21.75h-3.5c-3.771 0-5.657 0-6.828-1.172S2.25 17.521 2.25 13.75v-3.5c0-3.771 0-5.657 1.172-6.828S6.479 2.25 10.25 2.25h3.5c3.771 0 5.657 0 6.828 1.172s1.172 3.057 1.172 6.828v3.5c0 3.771 0 5.657-1.172 6.828s-3.057 1.172-6.828 1.172Zm3.75-3V5.25",
        sw: 1.7,
      },
    ],
    filled: [
      {
        d: "M6.25 2.25h11.5a4 4 0 0 1 4 4v11.5a4 4 0 0 1 -4 4h-11.5a4 4 0 0 1 -4 -4v-11.5a4 4 0 0 1 4 -4z",
      },
      { d: "M18.5 18.75V5.25", sw: 1.2, ko: true },
    ],
  },
  32: {
    outlined: [
      {
        d: "M19 29h-6c-4.714 0-7.071 0-8.536-1.465C3 26.072 3 23.714 3 19v-6c0-4.714 0-7.071 1.464-8.536C5.93 3 8.286 3 13 3h6c4.714 0 7.071 0 8.535 1.464C29 5.93 29 8.286 29 13v6c0 4.714 0 7.071-1.465 8.535C26.072 29 23.714 29 19 29Zm5-4V7",
        sw: 2,
      },
    ],
    filled: [
      { d: "M8 3h16a5 5 0 0 1 5 5v16a5 5 0 0 1 -5 5h-16a5 5 0 0 1 -5 -5v-16a5 5 0 0 1 5 -5z" },
      { d: "M24 25V7", sw: 1.5, ko: true },
    ],
  },
};

// Artwork from ui-v3.55.0, drawn unless an IconArtworkProvider selects "latest".
const PREVIOUS_VARIANTS: IconVariants = {
  16: {
    outlined: [
      {
        d: "M4.5 2h7A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2Z",
        sw: 1,
      },
      { d: "M11 11.5v-7", sw: 1 },
    ],
    filled: [
      {
        d: "M4.5 1.5h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z M10.5 4.5a0.5 0.5 0 0 1 1 0v7a0.5 0.5 0 0 1-1 0Z",
        eo: true,
      },
    ],
  },
  24: {
    outlined: [
      {
        d: "M6.25 2.85h11.5a3.4 3.4 0 0 1 3.4 3.4v11.5a3.4 3.4 0 0 1-3.4 3.4H6.25a3.4 3.4 0 0 1-3.4-3.4V6.25a3.4 3.4 0 0 1 3.4-3.4Z",
        sw: 1.2,
      },
      { d: "M17.5 18.75V5.25", sw: 1.2 },
    ],
    filled: [
      {
        d: "M6.25 2.25h11.5a4 4 0 0 1 4 4v11.5a4 4 0 0 1-4 4H6.25a4 4 0 0 1-4-4V6.25a4 4 0 0 1 4-4Z M17.9 5.25a0.6 0.6 0 0 1 1.2 0v13.5a0.6 0.6 0 0 1-1.2 0Z",
        eo: true,
      },
    ],
  },
  32: {
    outlined: [
      {
        d: "M8 3.75h16a4.25 4.25 0 0 1 4.25 4.25v16A4.25 4.25 0 0 1 24 28.25H8A4.25 4.25 0 0 1 3.75 24V8A4.25 4.25 0 0 1 8 3.75Z",
        sw: 1.5,
      },
      { d: "M24 25V7", sw: 1.5 },
    ],
    filled: [
      {
        d: "M8 3h16a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z M23.25 7a0.75 0.75 0 0 1 1.5 0v18a0.75 0.75 0 0 1-1.5 0Z",
        eo: true,
      },
    ],
  },
};

/** Props for {@link MenuOpenIcon}. See {@link BaseIconProps} for the shared shape. */
export type MenuOpenIconProps = BaseIconProps;

/**
 * Menu Open icon. Renders at sizes 16, 24, or 32 px with outlined and filled variants.
 *
 * @example
 * ```tsx
 * <MenuOpenIcon size={24} filled />
 * ```
 */
export const MenuOpenIcon = React.forwardRef<SVGSVGElement, MenuOpenIconProps>((props, ref) => (
  <BaseIcon ref={ref} variants={VARIANTS} previousVariants={PREVIOUS_VARIANTS} {...props} />
));

MenuOpenIcon.displayName = "MenuOpenIcon";
