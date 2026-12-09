import * as React from "react";
import { BaseIcon } from "./BaseIcon";
import type { BaseIconProps, IconVariants } from "./types";

const VARIANTS: IconVariants = {
  16: {
    outlined: [
      {
        d: "M8 14c2.828 0 4.243 0 5.121-.879C14 12.243 14 10.828 14 8s0-4.243-.879-5.121C12.243 2 10.828 2 8 2s-4.243 0-5.121.879C2 3.757 2 5.172 2 8s0 4.243.879 5.121C3.757 14 5.172 14 8 14Z",
        sw: 1.3,
      },
      { d: "M5 11V5", sw: 1.3 },
    ],
    filled: [
      { d: "M4.5 1.5h7a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h-7a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3z" },
      { d: "M5 11.5v-7", sw: 1, ko: true },
    ],
  },
  24: {
    outlined: [
      {
        d: "M10 22h4c3.771 0 5.657 0 6.828-1.172S22 17.771 22 14v-4c0-3.771 0-5.657-1.172-6.828S17.771 2 14 2h-4C6.229 2 4.343 2 3.172 3.172S2 6.229 2 10v4c0 3.771 0 5.657 1.172 6.828S6.229 22 10 22Z",
        sw: 1.7,
      },
      { d: "M6 18V6", sw: 1.7 },
    ],
    filled: [
      {
        d: "M6.25 2.25h11.5a4 4 0 0 1 4 4v11.5a4 4 0 0 1 -4 4h-11.5a4 4 0 0 1 -4 -4v-11.5a4 4 0 0 1 4 -4z",
      },
      { d: "M5.5 18.75V5.25", sw: 1.2, ko: true },
    ],
  },
  32: {
    outlined: [
      {
        d: "M13 29h6c4.714 0 7.071 0 8.535-1.465C29 26.072 29 23.714 29 19v-6c0-4.714 0-7.071-1.465-8.536C26.072 3 23.714 3 19 3h-6C8.286 3 5.929 3 4.464 4.464 3 5.93 3 8.286 3 13v6c0 4.714 0 7.071 1.464 8.535C5.93 29 8.286 29 13 29Z",
        sw: 2,
      },
      { d: "M8 24V8", sw: 2 },
    ],
    filled: [
      { d: "M8 3h16a5 5 0 0 1 5 5v16a5 5 0 0 1 -5 5h-16a5 5 0 0 1 -5 -5v-16a5 5 0 0 1 5 -5z" },
      { d: "M8 25V7", sw: 1.5, ko: true },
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
      { d: "M5 11.5v-7", sw: 1 },
    ],
    filled: [
      {
        d: "M4.5 1.5h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z M4.5 4.5a0.5 0.5 0 0 1 1 0v7a0.5 0.5 0 0 1-1 0Z",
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
      { d: "M6.5 18.75V5.25", sw: 1.2 },
    ],
    filled: [
      {
        d: "M6.25 2.25h11.5a4 4 0 0 1 4 4v11.5a4 4 0 0 1-4 4H6.25a4 4 0 0 1-4-4V6.25a4 4 0 0 1 4-4Z M4.9 5.25a0.6 0.6 0 0 1 1.2 0v13.5a0.6 0.6 0 0 1-1.2 0Z",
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
      { d: "M8 25V7", sw: 1.5 },
    ],
    filled: [
      {
        d: "M8 3h16a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z M7.25 7a0.75 0.75 0 0 1 1.5 0v18a0.75 0.75 0 0 1-1.5 0Z",
        eo: true,
      },
    ],
  },
};

/** Props for {@link MenuCloseIcon}. See {@link BaseIconProps} for the shared shape. */
export type MenuCloseIconProps = BaseIconProps;

/**
 * Menu Close icon. Renders at sizes 16, 24, or 32 px with outlined and filled variants.
 *
 * @example
 * ```tsx
 * <MenuCloseIcon size={24} filled />
 * ```
 */
export const MenuCloseIcon = React.forwardRef<SVGSVGElement, MenuCloseIconProps>((props, ref) => (
  <BaseIcon ref={ref} variants={VARIANTS} previousVariants={PREVIOUS_VARIANTS} {...props} />
));

MenuCloseIcon.displayName = "MenuCloseIcon";
