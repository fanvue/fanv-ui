import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import { cn } from "../../utils/cn";
import { AIIcon } from "../Icons/AIIcon";
import { SpinnerIcon } from "../Icons/SpinnerIcon";

/** Visual style variant of the button. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "link"
  | "brand"
  | "destructive"
  | "secondaryDestructive"
  | "white"
  | "alwaysBlack"
  | "ai"
  | "tertiaryDestructive"
  | "tertiaryMuted"
  | "text";

/** Button height in pixels. */
export type ButtonSize = "48" | "40" | "32" | "24";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button. @default "primary" */
  variant?: ButtonVariant;
  /** Height of the button in pixels. @default "40" */
  size?: ButtonSize;
  /**
   * Forces the dark-surface treatment regardless of theme. Only honored on
   * `primary`, `secondary`, `tertiary`, and `outline` variants; ignored on
   * all others. Use when placing the button on a dark background in a light
   * theme (e.g. an inverted hero or modal).
   * @default false
   */
  negative?: boolean;
  /**
   * Icon element displayed before the label. The `ai` variant shows the AI icon by
   * default and keeps its full side padding with any icon, per V2 Button AI.
   */
  leftIcon?: React.ReactNode;
  /** Icon element displayed after the label. */
  rightIcon?: React.ReactNode;
  /** When `true`, replaces the label with a spinner and disables interaction. @default false */
  loading?: boolean;
  /** Merge props onto a child element instead of rendering a `<button>`. @default false */
  asChild?: boolean;
  /** Old price shown with a strikethrough before the current price. */
  discount?: string;
  /** Current price shown inside the button after the label and icons. */
  price?: string;
  /** When `true`, the button will take the full width of its container. @default false */
  fullWidth?: boolean;
}

const NEGATIVE_AWARE_VARIANTS = new Set<ButtonVariant>([
  "primary",
  "secondary",
  "tertiary",
  "outline",
  "brand",
]);

/** The `24` size is squared (`rounded-xs`) with 12px text, matching Figma; every larger size is a pill. */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  "48": "h-12 rounded-full px-6 py-3 typography-body-default-16px-semibold",
  "40": "h-10 rounded-full px-4 py-2 typography-body-default-16px-semibold",
  "32": "h-8 rounded-full px-3 py-[7px] typography-body-small-14px-semibold",
  "24": "h-6 rounded-xs px-2 py-1 typography-description-12px-semibold",
};

const ICON_SIDE_PADDING_CLASSES: Record<ButtonSize, { left: string; right: string }> = {
  "48": { left: "pl-5", right: "pr-5" },
  "40": { left: "pl-3", right: "pr-3" },
  "32": { left: "pl-2", right: "pr-2" },
  "24": { left: "pl-1", right: "pr-1" },
};

const MUTED_SIZE_CLASSES: Record<ButtonSize, string> = {
  "48": "h-12 rounded-full px-6 py-3 typography-body-default-16px-regular",
  "40": "h-10 rounded-full px-4 py-2 typography-body-default-16px-regular",
  "32": "h-8 rounded-full px-3 py-[7px] typography-body-small-14px-regular",
  "24": "h-6 rounded-xs px-2 py-1 typography-description-12px-regular",
};

const ICON_SIZE_CLASS: Record<ButtonSize, string> = {
  "48": "size-5",
  "40": "size-5",
  "32": "size-4",
  "24": "size-3.5",
};

/** Targets only direct SVG children so non-icon content (e.g. Pill) can size naturally. */
const ICON_WRAPPER_CLASS: Record<ButtonSize, string> = {
  "48": "[&>svg]:size-5",
  "40": "[&>svg]:size-5",
  "32": "[&>svg]:size-4",
  "24": "[&>svg]:size-3.5",
};

/**
 * AI variant paints a flat fill over a fixed-angle gradient stroke. The fill is written
 * as a two-stop gradient of one colour because the border-box/padding-box clip trick
 * that draws the stroke requires both layers to be background images. Per V2 Button AI:
 * Buttons/AI/Default fill (AI/Hover on hover) inside a 1px stroke that runs Stroke-End →
 * Stroke-Start → Stroke-End left to right, with no glow.
 */
const AI_GRADIENT =
  "[background-clip:padding-box,border-box] [background-image:linear-gradient(var(--color-buttons-ai-default),var(--color-buttons-ai-default)),linear-gradient(90deg,var(--color-buttons-ai-stroke-end)_0%,var(--color-buttons-ai-stroke-start)_50%,var(--color-buttons-ai-stroke-end)_100%)] [background-origin:border-box] hover:[background-image:linear-gradient(var(--color-buttons-ai-hover),var(--color-buttons-ai-hover)),linear-gradient(90deg,var(--color-buttons-ai-stroke-end)_0%,var(--color-buttons-ai-stroke-start)_50%,var(--color-buttons-ai-stroke-end)_100%)]";

const DISABLED_FILL = "bg-buttons-disabled-default text-content-disabled";
const DISABLED_FILL_NEGATIVE = "bg-buttons-disabled-negative text-content-disabled";
/**
 * Under the v2 palette a disabled secondary button keeps its 5% resting fill, so it never
 * reads heavier than an enabled one; the disabled text marks the state.
 */
const DISABLED_FILL_SECONDARY = `${DISABLED_FILL} theme-v2:bg-buttons-secondary-default`;
const BRAND_UPSELL =
  "fv-upsell fv-upsell-shine bg-buttons-brand-default text-content-always-black hover:[--fv-upsell-end:var(--color-buttons-brand-hover)] active:[--fv-upsell-end:var(--color-buttons-brand-hover)]";
const DISABLED_TRANSPARENT = "bg-transparent text-content-disabled";

/**
 * Class strings for each `ButtonVariant`, indexed by `negative` and `disabled`
 * state. `negative` and `negativeDisabled` are only honored when the variant
 * is in `NEGATIVE_AWARE_VARIANTS` — other variants fall back to the default /
 * disabled entries regardless of the `negative` prop.
 */
type VariantClasses = {
  default: string;
  disabled: string;
  negative?: string;
  negativeDisabled?: string;
};

const VARIANT_CLASSES: Record<ButtonVariant, VariantClasses> = {
  primary: {
    default:
      "bg-buttons-primary-default text-content-primary-inverted hover:bg-buttons-primary-hover hover:text-content-primary-inverted active:bg-buttons-primary-hover active:text-content-primary-inverted",
    disabled: DISABLED_FILL,
    negative:
      "bg-buttons-primary-negative-default text-content-primary hover:bg-buttons-primary-negative-hover active:bg-buttons-primary-negative-hover",
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  secondary: {
    default:
      "bg-buttons-secondary-default text-content-primary hover:bg-buttons-secondary-hover active:bg-buttons-secondary-hover",
    disabled: DISABLED_FILL_SECONDARY,
    negative:
      "bg-buttons-secondary-negative-default text-content-primary-inverted hover:bg-buttons-secondary-negative-hover active:bg-buttons-secondary-negative-hover",
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  tertiary: {
    default:
      "bg-transparent text-content-primary hover:bg-buttons-tertiary-hover active:bg-buttons-tertiary-hover",
    disabled: DISABLED_TRANSPARENT,
    negative:
      "bg-transparent text-content-primary-inverted hover:bg-buttons-tertiary-negative-hover active:bg-buttons-tertiary-negative-hover",
    negativeDisabled: DISABLED_TRANSPARENT,
  },
  outline: {
    default:
      "border border-buttons-outline-default bg-transparent text-content-primary hover:bg-buttons-outline-hover active:bg-buttons-outline-hover",
    disabled: "border border-buttons-disabled-default bg-transparent text-content-disabled",
    negative:
      "border border-buttons-outline-negative-default bg-transparent text-content-primary-inverted hover:bg-buttons-outline-negative-hover active:bg-buttons-outline-negative-hover",
    negativeDisabled:
      "border border-buttons-disabled-negative bg-transparent text-content-disabled",
  },
  brand: {
    default: BRAND_UPSELL,
    negative: `${BRAND_UPSELL} fv-upsell-negative`,
    disabled: DISABLED_FILL,
    negativeDisabled: DISABLED_FILL_NEGATIVE,
  },
  destructive: {
    default:
      "bg-buttons-error-default text-content-always-white hover:bg-buttons-error-hover hover:text-content-always-white active:bg-buttons-error-hover active:text-content-always-white",
    disabled: DISABLED_FILL,
  },
  secondaryDestructive: {
    default:
      "bg-buttons-secondary-error-default text-buttons-secondary-error-content hover:bg-buttons-secondary-error-hover active:bg-buttons-secondary-error-hover",
    disabled: DISABLED_FILL,
  },
  white: {
    default:
      "bg-buttons-always-white-default text-content-always-black hover:bg-buttons-always-white-hover hover:text-content-always-black active:bg-buttons-always-white-hover active:text-content-always-black",
    disabled: DISABLED_FILL,
  },
  alwaysBlack: {
    default:
      "bg-buttons-always-black-default text-content-always-white hover:bg-buttons-always-black-hover hover:text-content-always-white active:bg-buttons-always-black-hover active:text-content-always-white",
    disabled: DISABLED_FILL,
  },
  ai: {
    default: `border border-transparent text-content-primary ${AI_GRADIENT}`,
    disabled: DISABLED_FILL,
  },
  link: {
    default:
      "bg-transparent text-content-primary underline decoration-solid hover:bg-buttons-tertiary-hover active:bg-buttons-tertiary-hover",
    disabled: "bg-transparent text-content-primary underline decoration-solid opacity-50",
  },
  tertiaryDestructive: {
    default:
      "bg-buttons-tertiary-error-default text-buttons-tertiary-error-content hover:bg-buttons-tertiary-error-hover active:bg-buttons-tertiary-error-hover",
    disabled: DISABLED_TRANSPARENT,
  },
  tertiaryMuted: {
    default:
      "bg-transparent text-content-secondary hover:bg-buttons-tertiary-hover active:bg-buttons-tertiary-hover",
    disabled: DISABLED_TRANSPARENT,
  },
  text: {
    default: "bg-transparent text-content-primary hover:underline active:underline",
    disabled: "bg-transparent text-content-primary opacity-50",
  },
};

function getVariantClasses(variant: ButtonVariant, negative: boolean, disabled: boolean): string {
  const spec = VARIANT_CLASSES[variant];
  const isNegative = NEGATIVE_AWARE_VARIANTS.has(variant) && negative;
  if (disabled) return (isNegative && spec.negativeDisabled) || spec.disabled;
  return (isNegative && spec.negative) || spec.default;
}

function getIconPaddingClasses(
  size: ButtonSize,
  hasLeftIcon: boolean,
  hasRightIcon: boolean,
): string | undefined {
  const padding = ICON_SIDE_PADDING_CLASSES[size];
  return cn(hasLeftIcon && padding.left, hasRightIcon && padding.right);
}

/** Recursively extract text content from React nodes for accessible labels */
function getTextContent(node: React.ReactNode): string | undefined {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (React.isValidElement(node)) {
    return getTextContent((node.props as { children?: React.ReactNode }).children);
  }
  if (Array.isArray(node)) {
    const text = node.map(getTextContent).filter(Boolean).join("");
    return text || undefined;
  }
  return undefined;
}

const LoadingSpinner = ({ size }: { size: ButtonSize }) => {
  return (
    <span aria-hidden="true">
      <SpinnerIcon spin className={ICON_SIZE_CLASS[size]}>
        <title>Loading</title>
      </SpinnerIcon>
    </span>
  );
};

function renderContent({
  loading,
  asChild,
  children,
  size,
  leftIcon,
  rightIcon,
  iconSizeClass,
  discount,
  price,
}: {
  loading: boolean;
  asChild: boolean;
  children: React.ReactNode;
  size: ButtonSize;
  leftIcon: React.ReactNode;
  rightIcon: React.ReactNode;
  iconSizeClass: string;
  discount?: string;
  price?: string;
  fullWidth?: boolean;
}) {
  if (loading) {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(
        children as React.ReactElement<{ children?: React.ReactNode }>,
        undefined,
        <LoadingSpinner size={size} />,
      );
    }
    return (
      <>
        <LoadingSpinner size={size} />
        <span className="sr-only">{children}</span>
      </>
    );
  }

  if (asChild) return children;

  return (
    <>
      {leftIcon && (
        <span
          className={cn("flex shrink-0 items-center justify-center", iconSizeClass)}
          aria-hidden="true"
        >
          {leftIcon}
        </span>
      )}
      {React.Children.map(children, (child) =>
        typeof child === "string" ? (
          child.trim() ? (
            <span className="min-w-0 truncate">{child}</span>
          ) : null
        ) : typeof child === "number" ? (
          <span className="min-w-0 truncate">{child}</span>
        ) : (
          child
        ),
      )}
      {rightIcon && (
        <span
          className={cn("flex shrink-0 items-center justify-center", iconSizeClass)}
          aria-hidden="true"
        >
          {rightIcon}
        </span>
      )}
      {(price || discount) && (
        <div>
          {discount && (
            <span className="typography-body-default-16px-regular line-through" aria-hidden="true">
              {discount}
            </span>
          )}
          {price && (
            <span className="ml-2" aria-hidden="true">
              {price}
            </span>
          )}
        </div>
      )}
    </>
  );
}

/**
 * A versatile button component with multiple visual variants, sizes, icon
 * slots, loading state, and optional pricing display.
 *
 * Pass `negative` when rendering on an inverted surface to opt into the
 * inverted treatment for `primary`, `secondary`, `tertiary`, `outline` and
 * `brand` variants.
 *
 * The `brand` variant is the Figma "Upsell" button: a green radial fill with a
 * green glow and a highlight that circles the rim once. With `negative` it takes
 * the other theme's glow, made for the inverted surface. The highlight holds
 * still when the user prefers reduced motion. Keep it for upgrade and purchase
 * prompts. The fill is a gradient, so a `bg-*` class sits under it: recolour it
 * through `--fv-upsell-end`, or pair the class with `bg-none`.
 *
 * The `tertiaryDestructive` variant is the Figma "Tertiary Error" button: use it for
 * destructive actions that shouldn't shout (Revoke, Remove, Cancel invite, Delete the
 * content). Use `destructive` for a big, final delete.
 *
 * The `tertiaryMuted` variant is the tertiary button with a grey, regular-weight label: use
 * it for low-emphasis navigation such as Back and Skip.
 *
 * The `ai` variant ships with the AI sparkle icon baked in (locked at 16px
 * regardless of button size); pass `leftIcon` to override the default sparkle.
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="40" leftIcon={<StarIcon />}>
 *   Continue
 * </Button>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "40",
      negative = false,
      leftIcon,
      rightIcon,
      loading = false,
      asChild = false,
      disabled,
      children,
      discount,
      price,
      fullWidth = false,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = Boolean(disabled);
    const isInteractionDisabled = isDisabled || loading;
    const iconSizeClass = variant === "ai" ? "[&>svg]:size-4" : ICON_WRAPPER_CLASS[size];
    const effectiveLeftIcon = leftIcon ?? (variant === "ai" ? <AIIcon filled /> : undefined);
    const iconPaddingClasses =
      variant === "ai"
        ? undefined
        : getIconPaddingClasses(size, Boolean(effectiveLeftIcon), Boolean(rightIcon));

    const buttonSpecificProps = !asChild
      ? {
          type: "button" as const,
          "data-testid": "button",
          disabled: isInteractionDisabled,
        }
      : isInteractionDisabled
        ? { "aria-disabled": true }
        : {};

    const loadingLabelProps = loading && asChild ? { "aria-label": getTextContent(children) } : {};

    const content = renderContent({
      loading,
      asChild,
      children,
      size,
      leftIcon: effectiveLeftIcon,
      rightIcon,
      iconSizeClass,
      discount,
      price,
    });

    return (
      <Comp
        ref={ref}
        {...buttonSpecificProps}
        aria-busy={loading}
        {...loadingLabelProps}
        className={cn(
          "inline-flex min-w-0 cursor-pointer items-center gap-2 whitespace-nowrap transition-colors",
          "focus-visible:shadow-focus-ring focus-visible:outline-none",
          isInteractionDisabled && "pointer-events-none cursor-not-allowed",
          `${price ? "justify-between" : "justify-center"}`,
          fullWidth && "w-full",
          variant === "tertiaryMuted" ? MUTED_SIZE_CLASSES[size] : SIZE_CLASSES[size],
          iconPaddingClasses,
          getVariantClasses(variant, negative, isDisabled),
          className,
        )}
        {...props}
      >
        {content}
      </Comp>
    );
  },
);

Button.displayName = "Button";
