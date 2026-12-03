/**
 * Focus treatment for a text-input container under the v2 palette: a 1px
 * `Border/Selected` stroke in place of the inset focus ring. Shared by TextField,
 * TextArea, PhoneField and Autocomplete so the four containers cannot drift.
 */
export const INPUT_FIELD_V2_FOCUS_CLASSES =
  "theme-v2:has-focus-visible:border-border-selected theme-v2:has-focus-visible:after:shadow-none";

/**
 * Disabled treatment for a text-input container. The current palette fades the
 * field to 50% opacity; the v2 palette takes the Figma Disabled state instead: no
 * border, `Inputs/Inputs Disabled` fill, full opacity.
 */
export const INPUT_FIELD_DISABLED_CLASSES =
  "theme-v2:border-transparent theme-v2:bg-inputs-inputs-disabled opacity-50 theme-v2:opacity-100";

/**
 * Text of a 40px field: Body Small (14px), or Body Default (16px) on touch screens,
 * where iOS zooms into any focused input under 16px. The Select trigger and the
 * Autocomplete options take it too, to match the inputs beside them.
 * `pointer-coarse:` needs Tailwind 4.1 or later.
 */
export const FIELD_40_TEXT_CLASSES =
  "typography-body-small-14px-regular pointer-coarse:typography-body-default-16px-regular";

/** Autofill text that matches {@link FIELD_40_TEXT_CLASSES}. */
export const FIELD_40_AUTOFILL_CLASSES = "autofill-body-md pointer-coarse:autofill-body-lg";
