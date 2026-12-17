import * as React from "react";
import { cn } from "../../utils/cn";
import { Count, type CountSize } from "../Count/Count";
import { IconDefaultsContext, NO_ICON_DEFAULTS } from "../Icons/IconDefaults";

/**
 * Visual style variant of the icon button.
 *
 * `primary`, `secondary`, `tertiary`, `tertiaryDestructive`, `outline`, `error`,
 * `white` and `black` use the shared button colour tokens and a size-driven shape
 * (squared at the `24` size, circular otherwise). Of these, `primary`,
 * `secondary`, `tertiary` and `outline` also honour the
 * {@link IconButtonProps.negative} prop, as does `upsell`, which takes the other
 * theme's glow.
 *
 * `upsell` is the Figma "Upsell" icon button and matches `Button`'s `brand`
 * variant: a green radial fill, a green glow and a highlight that circles the
 * rim once, held still when the user prefers reduced motion. It takes the same
 * size-driven shape as the standard variants.
 *
 * `overlay` is a translucent dark fill with a backdrop blur, for buttons that sit
 * on photos or video. Its fill and icon look the same in light and dark themes, while
 * the keyboard focus ring still follows the theme. It takes the same size-driven
 * shape as the standard variants.
 *
 * `tertiaryDestructive` is the Figma "Tertiary Error" icon button: use it for
 * destructive actions that shouldn't shout (Revoke, Remove, Cancel invite, Delete
 * the content). Use `error` for a big, final delete.
 *
 * `brand`, `contrast`, `messaging`, `navTray`, `stop` and `microphone` are
 * bespoke variants that stay circular at every size.
 */
export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "error"
  | "white"
  | "black"
  | "brand"
  | "upsell"
  | "contrast"
  | "messaging"
  | "navTray"
  | "tertiaryDestructive"
  | "stop"
  | "microphone"
  | "overlay"
  | "field";

/** Icon button size in pixels. */
export type IconButtonSize = "24" | "32" | "40" | "48" | "52" | "72";

const iconSizeVariants: Record<IconButtonSize, string> = {
  24: "[&>svg]:size-4",
  32: "[&>svg]:size-4",
  40: "[&>svg]:size-4",
  48: "[&>svg]:size-6",
  52: "[&>svg]:size-7",
  72: "[&>svg]:size-8",
};

const sizeVariants: Record<IconButtonSize, string> = {
  24: "size-6 p-1",
  32: "size-8 p-1.5",
  40: "size-10 p-[10px]",
  48: "size-12 p-3",
  52: "size-[52px] p-2",
  72: "size-[72px] p-4",
};

const countSizeMap: Record<IconButtonSize, CountSize> = {
  24: "16",
  32: "24",
  40: "32",
  48: "32",
  52: "32",
  72: "32",
};

/**
 * Variants whose corner radius is size-driven (see {@link IconButton}): the `24`
 * size is squared (`rounded-xs`), every larger size stays circular. All other
 * variants are circular at every size.
 */
const SIZE_DRIVEN_SHAPE_VARIANTS = new Set<IconButtonVariant>([
  "primary",
  "secondary",
  "tertiary",
  "tertiaryDestructive",
  "outline",
  "error",
  "white",
  "black",
  "upsell",
  "overlay",
]);

/** Variants that honour the `negative` (dark-surface) treatment. */
const NEGATIVE_AWARE_VARIANTS = new Set<IconButtonVariant>([
  "primary",
  "secondary",
  "tertiary",
  "outline",
  "upsell",
]);

const DISABLED_FILL = "disabled:bg-buttons-disabled-default disabled:text-content-disabled";
const DISABLED_FILL_NEGATIVE =
  "disabled:bg-buttons-disabled-negative disabled:text-content-disabled";
/**
 * Under the v2 palette a disabled secondary icon button keeps its 5% resting fill, so it
 * never reads heavier than an enabled one; the disabled icon colour marks the state.
 */
const DISABLED_FILL_SECONDARY = `${DISABLED_FILL} theme-v2:disabled:bg-buttons-secondary-default`;
const UPSELL =
  "fv-upsell fv-upsell-shine bg-buttons-brand-default text-content-always-black not-disabled:hover:[--fv-upsell-end:var(--color-buttons-brand-hover)] not-disabled:active:[--fv-upsell-end:var(--color-buttons-brand-hover)]";
const DISABLED_TRANSPARENT = "disabled:text-content-disabled";
const DISABLED_OPACITY = "disabled:opacity-50";

type VariantClasses = {
  default: string;
  disabled: string;
  negative?: string;
  negativeDisabled?: string;
};

/**
 * Icon button styling for every variant. The disabled treatment is expressed
 * with the CSS `disabled:` variant (not the `disabled` prop) so an ancestor
 * `<fieldset disabled>` is styled too; hover is guarded with `not-disabled:` so
 * it never fights the disabled state.
 */
const VARIANT_CLASSES: Record<IconButtonVariant, VariantClasses> = {
  primary: {
    default:
      "focus-ring-on-light bg-buttons-primary-default text-content-primary-inverted not-disabled:hover:bg-buttons-primary-hover not-disabled:active:bg-buttons-primary-hover",
    disabled: DISABLED_FILL,
    negative:
      "bg-buttons-primary-negative-default text-content-primary not-disabled:hover:bg-buttons-primary-negative-hover not-disabled:active:bg-buttons-primary-negative-hover",
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  secondary: {
    default:
      "bg-buttons-secondary-default text-content-primary not-disabled:hover:bg-buttons-secondary-hover not-disabled:active:bg-buttons-secondary-hover",
    disabled: DISABLED_FILL_SECONDARY,
    negative:
      "focus-ring-on-light bg-buttons-secondary-negative-default text-content-primary-inverted not-disabled:hover:bg-buttons-secondary-negative-hover not-disabled:active:bg-buttons-secondary-negative-hover",
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  tertiary: {
    default:
      "bg-transparent text-content-primary not-disabled:hover:bg-buttons-tertiary-hover not-disabled:active:bg-buttons-tertiary-hover",
    disabled: DISABLED_TRANSPARENT,
    negative:
      "focus-ring-on-light bg-transparent text-content-primary-inverted not-disabled:hover:bg-buttons-tertiary-negative-hover not-disabled:active:bg-buttons-tertiary-negative-hover",
    negativeDisabled: DISABLED_TRANSPARENT,
  },
  outline: {
    default:
      "border border-buttons-outline-default bg-transparent text-content-primary not-disabled:hover:bg-buttons-outline-hover not-disabled:active:bg-buttons-outline-hover",
    disabled: "disabled:border-buttons-disabled-default disabled:text-content-disabled",
    negative:
      "focus-ring-on-light border border-buttons-outline-negative-default bg-transparent text-content-primary-inverted not-disabled:hover:bg-buttons-outline-negative-hover not-disabled:active:bg-buttons-outline-negative-hover",
    negativeDisabled: "disabled:border-buttons-disabled-negative disabled:text-content-disabled",
  },
  error: {
    default:
      "bg-buttons-error-default text-content-always-white not-disabled:hover:bg-buttons-error-hover not-disabled:active:bg-buttons-error-hover",
    disabled: DISABLED_FILL,
  },
  white: {
    default:
      "focus-ring-on-light bg-buttons-always-white-default text-content-always-black not-disabled:hover:bg-buttons-always-white-hover not-disabled:active:bg-buttons-always-white-hover",
    disabled: DISABLED_FILL,
  },
  black: {
    default:
      "bg-buttons-always-black-default text-content-always-white not-disabled:hover:bg-buttons-always-black-hover not-disabled:active:bg-buttons-always-black-hover",
    disabled: DISABLED_FILL,
  },
  brand: {
    default:
      "bg-content-always-black text-brand-primary-default hover:bg-brand-primary-default hover:text-content-always-black not-disabled:active:bg-brand-primary-default not-disabled:active:text-content-always-black",
    disabled: DISABLED_OPACITY,
  },
  upsell: {
    default: UPSELL,
    negative: `${UPSELL} fv-upsell-negative`,
    disabled: DISABLED_FILL,
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  contrast: {
    default:
      "bg-transparent text-content-always-white hover:bg-brand-primary-muted not-disabled:active:bg-brand-primary-muted",
    disabled: DISABLED_OPACITY,
  },
  messaging: {
    default:
      "bg-content-always-black text-brand-primary-default hover:bg-brand-primary-default hover:text-content-always-black not-disabled:active:bg-brand-primary-default not-disabled:active:text-content-always-black",
    disabled: DISABLED_OPACITY,
  },
  navTray: {
    default:
      "bg-transparent text-content-primary hover:bg-brand-primary-muted not-disabled:active:bg-brand-primary-muted",
    disabled: DISABLED_OPACITY,
  },
  tertiaryDestructive: {
    default:
      "bg-buttons-tertiary-error-default text-buttons-tertiary-error-content not-disabled:hover:bg-buttons-tertiary-error-hover not-disabled:active:bg-buttons-tertiary-error-hover",
    disabled: DISABLED_TRANSPARENT,
  },
  stop: {
    default:
      "focus-ring-on-light bg-buttons-primary-default text-content-primary-inverted hover:bg-buttons-brand-default hover:text-content-always-black not-disabled:active:bg-buttons-brand-default not-disabled:active:text-content-always-black",
    disabled: DISABLED_OPACITY,
  },
  microphone: {
    default:
      "focus-ring-on-light bg-buttons-primary-default text-content-primary-inverted hover:bg-buttons-brand-default hover:text-content-always-black not-disabled:active:bg-buttons-brand-default not-disabled:active:text-content-always-black",
    disabled: DISABLED_OPACITY,
  },
  overlay: {
    default:
      "bg-buttons-overlay-default text-content-always-white backdrop-blur-sm not-disabled:hover:bg-buttons-overlay-hover not-disabled:active:bg-buttons-overlay-hover",
    disabled: DISABLED_OPACITY,
  },
  // Carries the input surface rather than a button one, so an icon-only action can
  // sit flush in a row of fields (Figma draws these as a `V2 Input Fields` instance
  // with only an icon inside). Border and hover match the Select trigger it lines up
  // with, so the row reads as one control group.
  field: {
    default:
      "border border-border-input bg-inputs-inputs-primary text-content-primary not-disabled:hover:border-border-input-hover theme-v2:focus-visible:not-disabled:border-border-selected theme-v2:focus-visible:shadow-none",
    disabled: cn(
      DISABLED_TRANSPARENT,
      "theme-v2:disabled:border-transparent theme-v2:disabled:bg-inputs-inputs-disabled theme-v2:disabled:text-icons-disabled",
    ),
  },
};

function getVariantClasses(variant: IconButtonVariant, negative: boolean): string {
  const classes = VARIANT_CLASSES[variant];
  const isNegative = NEGATIVE_AWARE_VARIANTS.has(variant) && negative;
  const base = (isNegative && classes.negative) || classes.default;
  const disabledClasses = (isNegative && classes.negativeDisabled) || classes.disabled;
  return cn(base, disabledClasses);
}

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the icon button. @default "primary" */
  variant?: IconButtonVariant;
  /** Size of the button in pixels. @default "40" */
  size?: IconButtonSize;
  /** Icon element to render inside the button. */
  icon: React.ReactNode;
  /**
   * Forces the dark-surface treatment regardless of theme. Only honoured on the
   * `primary`, `secondary`, `tertiary`, and `outline` variants. @default false
   */
  negative?: boolean;
  /** When provided, displays a {@link Count} badge at the top-right corner. */
  counterValue?: number;
}

/**
 * A button containing only an icon. Use when an action can be represented by an
 * icon alone (e.g. close, send). Always pair with an `aria-label` for
 * accessibility.
 *
 * Shape is size-driven for the standard variants, `upsell` and `overlay`: the `24` size is
 * squared (`rounded-xs`), every larger size is circular. Bespoke variants (`brand`,
 * `contrast`, `messaging`, `navTray`, `stop`, `microphone`) stay circular at all
 * sizes. `field` is the exception that is never circular — it takes the inputs'
 * `rounded-sm` so it matches the fields it sits beside. Use it at `32`, `40` or
 * `48`: those are the sizes `Select` offers, and the variant only earns its
 * surface when it lines up with one.
 *
 * @example
 * ```tsx
 * <IconButton icon={<CloseIcon />} aria-label="Close" variant="tertiary" />
 * ```
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "40",
      icon,
      counterValue,
      negative = false,
      disabled = false,
      ...props
    },
    ref,
  ) => {
    if (process.env.NODE_ENV !== "production") {
      if (!props["aria-label"] && !props["aria-labelledby"] && !props.title) {
        console.warn(
          "IconButton: No accessible name provided. Add an `aria-label`, `aria-labelledby`, or `title` prop so screen readers can announce this button.",
        );
      }
    }

    return (
      <button
        ref={ref}
        type="button"
        data-testid="icon-button"
        disabled={disabled}
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center focus-visible:outline-none",
          "cursor-pointer transition-all duration-150 ease-in-out disabled:cursor-default",
          "focus-visible:shadow-focus-ring",
          // `field` takes the inputs' radius at every size so it lines up with the
          // fields around it; everything else keeps the existing size-driven shape.
          variant === "field"
            ? "rounded-sm"
            : SIZE_DRIVEN_SHAPE_VARIANTS.has(variant) && size === "24"
              ? "rounded-xs"
              : "rounded-full",
          sizeVariants[size],
          getVariantClasses(variant, negative),
          className,
        )}
        {...props}
      >
        <span
          className={cn("flex shrink-0 items-center justify-center", iconSizeVariants[size])}
          aria-hidden="true"
        >
          {/* A button sizes its own icon, so a menu row's icon defaults stop here. */}
          <IconDefaultsContext.Provider value={NO_ICON_DEFAULTS}>
            {icon}
          </IconDefaultsContext.Provider>
        </span>

        {counterValue !== undefined && (
          <Count
            value={counterValue}
            variant="alert"
            size={countSizeMap[size]}
            className="absolute -top-0.5 -right-0.5 z-10"
          />
        )}
      </button>
    );
  },
);

IconButton.displayName = "IconButton";
