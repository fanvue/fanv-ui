import * as React from "react";
import { CheckOutlineIcon } from "@/index";
import { cn } from "../../utils/cn";
import {
  FIELD_40_AUTOFILL_CLASSES,
  FIELD_40_TEXT_CLASSES,
  INPUT_FIELD_DISABLED_CLASSES,
  INPUT_FIELD_V2_FOCUS_CLASSES,
} from "../../utils/inputFieldClasses";

/** Text field height in pixels. */
export type TextFieldSize = "48" | "40" | "32";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  /** Label text displayed above the input. Also used as the accessible name. */
  label?: string;
  /** Helper text displayed below the input. Replaced by `errorMessage` when `error` is `true`. */
  helperText?: string;
  /** Height of the text field in pixels. @default "48" */
  size?: TextFieldSize;
  /** Whether the text field is in an error state. @default false */
  error?: boolean;
  /** Error message displayed below the input. Shown instead of `helperText` when `error` is `true`. */
  errorMessage?: string;
  /** Whether the text field is validated. @default false */
  validated?: boolean;
  /** Icon element displayed at the left side of the input. */
  leftIcon?: React.ReactNode;
  /** Size in pixels of the slot that holds `leftIcon`. @default "16" */
  leftIconSize?: "16" | "24";
  /** Icon element displayed at the right side of the input. */
  rightIcon?: React.ReactNode;
  /** Fixed, non-editable label pinned inside the left edge of the field — for a prefix such as a currency symbol or country code. */
  leftLabel?: React.ReactNode;
  /** Fixed, non-editable label pinned inside the right edge of the field — for a unit or suffix such as a currency code or domain. */
  rightLabel?: React.ReactNode;
  /**
   * Trailing interactive element pinned to the right edge — typically a `Chip`
   * or `Button` (the "with button" field type). Reduces the right padding so the
   * control sits flush, and clicks on it do not steal focus from the input.
   */
  action?: React.ReactNode;
  /**
   * Field surface.
   * - `"primary"` — the page surface with an input border
   * - `"elevated"` — `Inputs Elevated` with no resting border, for fields placed on a
   *   card or modal whose own surface matches the primary input
   *
   * @default "primary"
   */
  surface?: TextFieldSurface;
  /** Whether the text field stretches to fill its container width. @default false */
  fullWidth?: boolean;
}

const CONTAINER_HEIGHT: Record<TextFieldSize, string> = {
  "48": "h-12",
  "40": "h-10",
  "32": "h-8",
};

const CONTAINER_PADDING_X: Record<TextFieldSize, string> = {
  "48": "px-4",
  "40": "px-4",
  "32": "px-3",
};

const CONTAINER_PADDING_X_WITH_ACTION: Record<TextFieldSize, string> = {
  "48": "pl-4 pr-2",
  "40": "pl-4 pr-2",
  "32": "pl-3 pr-2",
};

const CONTAINER_GAP: Record<TextFieldSize, string> = {
  "48": "gap-2.5",
  "40": "gap-2.5",
  "32": "gap-2",
};

const INPUT_TYPOGRAPHY: Record<TextFieldSize, string> = {
  "48": "typography-body-default-16px-regular autofill-body-lg",
  "40": `${FIELD_40_TEXT_CLASSES} ${FIELD_40_AUTOFILL_CLASSES}`,
  "32": "typography-body-small-14px-regular autofill-body-md",
};

const SIDE_LABEL_TYPOGRAPHY: Record<TextFieldSize, string> = {
  "48": "typography-body-default-16px-regular",
  "40": FIELD_40_TEXT_CLASSES,
  "32": "typography-body-small-14px-regular",
};

/** Surface of a {@link TextField}. */
export type TextFieldSurface = "primary" | "elevated";

function getContainerClassName(
  size: TextFieldSize,
  error: boolean,
  disabled?: boolean,
  hasAction?: boolean,
  surface: TextFieldSurface = "primary",
) {
  return cn(
    "relative flex items-center overflow-hidden rounded-sm border after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] has-focus-visible:outline-none has-focus-visible:after:shadow-focus-ring motion-safe:transition-colors",
    hasAction ? CONTAINER_PADDING_X_WITH_ACTION[size] : CONTAINER_PADDING_X[size],
    CONTAINER_GAP[size],
    surface === "elevated"
      ? [
          "border-0 bg-inputs-inputs-elevated",
          error
            ? [
                "shadow-[inset_0_0_0_1px_var(--color-error-content)] after:inset-px",
                disabled && "theme-v2:shadow-none",
              ]
            : [
                "theme-v2:has-focus-visible:after:shadow-[inset_0_0_0_1px_var(--color-border-selected)]",
                !disabled &&
                  "hover:not-has-focus-visible:after:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
              ],
        ]
      : [
          "bg-inputs-inputs-primary",
          error ? "border-error-content" : ["border-border-input", INPUT_FIELD_V2_FOCUS_CLASSES],
          !disabled && !error && "hover:border-border-input-hover",
        ],
    CONTAINER_HEIGHT[size],
    disabled && INPUT_FIELD_DISABLED_CLASSES,
  );
}

function LeadingIcon({
  size = "16",
  disabled,
  children,
}: {
  size?: "16" | "24";
  disabled?: boolean;
  children?: React.ReactNode;
}) {
  if (!children) return null;
  return (
    <span
      className={cn(
        "pointer-events-none flex shrink-0 items-center justify-center text-content-secondary",
        size === "24" ? "size-6" : "size-4",
        disabled && "theme-v2:text-icons-disabled",
      )}
    >
      {children}
    </span>
  );
}

function SideLabel({
  id,
  size,
  align,
  disabled,
  children,
}: {
  id?: string;
  size: TextFieldSize;
  align: "left" | "right";
  disabled?: boolean;
  children?: React.ReactNode;
}) {
  if (!children) return null;
  return (
    <span
      id={id}
      className={cn(
        "shrink-0 select-none whitespace-nowrap text-content-tertiary",
        align === "right" && "text-right",
        SIDE_LABEL_TYPOGRAPHY[size],
        disabled && "theme-v2:text-content-disabled",
      )}
    >
      {children}
    </span>
  );
}

function TrailingAdornment({
  rightIcon,
  validated,
  disabled,
}: {
  rightIcon?: React.ReactNode;
  validated: boolean;
  disabled?: boolean;
}) {
  if (!rightIcon && !validated) return null;
  return (
    <span
      className={cn(
        "flex shrink-0 items-center gap-2 text-content-secondary",
        disabled && "theme-v2:text-icons-disabled",
      )}
    >
      {rightIcon && (
        <span data-tf-interactive="" className="flex size-4 shrink-0 items-center justify-center">
          {rightIcon}
        </span>
      )}
      {validated && (
        <span className="pointer-events-none flex size-4 shrink-0 items-center justify-center">
          <CheckOutlineIcon className="text-success-content" />
        </span>
      )}
    </span>
  );
}

function TextFieldHelperText({
  id,
  error,
  children,
}: {
  id: string;
  error: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      id={id}
      className={cn(
        "typography-description-12px-regular pt-2",
        error ? "text-error-content" : "text-content-tertiary",
      )}
    >
      {children}
    </p>
  );
}

function warnMissingAccessibleName(label?: string, ariaLabel?: string, ariaLabelledBy?: string) {
  if (process.env.NODE_ENV !== "production") {
    if (!label && !ariaLabel && !ariaLabelledBy) {
      console.warn(
        "TextField: no accessible name provided. Pass a `label`, `aria-label`, or `aria-labelledby` prop.",
      );
    }
  }
}

/**
 * A text input field with optional label, helper/error text, icon slots, and side labels.
 *
 * Use `leftLabel` / `rightLabel` for fixed unit or prefix affordances (currency symbol,
 * country code, domain suffix). Provide at least one of `label`, `aria-label`, or
 * `aria-labelledby` for accessibility — a console warning is emitted in development if none are set.
 *
 * @example
 * ```tsx
 * <TextField
 *   label="Email"
 *   placeholder="you@example.com"
 *   error={!!emailError}
 *   errorMessage={emailError}
 * />
 * ```
 *
 * @example
 * ```tsx
 * <TextField label="Price" leftLabel="$" rightLabel="USD" placeholder="0.00" />
 * ```
 *
 * @example
 * ```tsx
 * <TextField
 *   label="Promo code"
 *   placeholder="Enter code"
 *   action={<Chip size="32" onClick={apply}>Apply</Chip>}
 * />
 * ```
 */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      helperText,
      size = "48",
      error = false,
      errorMessage,
      validated = false,
      leftIcon,
      leftIconSize,
      rightIcon,
      leftLabel,
      rightLabel,
      action,
      surface,
      className,
      id,
      disabled,
      fullWidth = false,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperTextId = `${inputId}-helper`;
    const leftLabelId = `${inputId}-left-label`;
    const rightLabelId = `${inputId}-right-label`;
    const bottomText = error && errorMessage ? errorMessage : helperText;

    const describedBy =
      [
        leftLabel != null ? leftLabelId : null,
        rightLabel != null ? rightLabelId : null,
        bottomText ? helperTextId : null,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const innerRef = React.useRef<HTMLInputElement>(null);
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
      },
      [ref],
    );

    // Keep clicks on the non-interactive adornments (icons, side labels, padding)
    // focusing the input, matching the old absolute/pointer-events-none layout.
    const handleContainerMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      const target = event.target as HTMLElement;
      if (target === innerRef.current) return;
      if (target.closest("[data-tf-interactive]")) return;
      event.preventDefault();
      innerRef.current?.focus();
    };

    warnMissingAccessibleName(label, props["aria-label"], props["aria-labelledby"]);

    return (
      <div
        className={cn("flex flex-col", fullWidth && "w-full", className)}
        data-disabled={disabled ? "" : undefined}
        data-error={error ? "" : undefined}
      >
        {label && (
          <label
            htmlFor={inputId}
            className="typography-description-12px-semibold pb-2 text-content-primary"
          >
            {label}
          </label>
        )}

        {/* biome-ignore lint/a11y/noStaticElementInteractions: focus bridge delegates pointer clicks on adornments to the input */}
        <div
          className={getContainerClassName(size, error, disabled, action != null, surface)}
          onMouseDown={handleContainerMouseDown}
        >
          <LeadingIcon size={leftIconSize} disabled={disabled}>
            {leftIcon}
          </LeadingIcon>
          <SideLabel id={leftLabelId} size={size} align="left" disabled={disabled}>
            {leftLabel}
          </SideLabel>

          <input
            ref={setRefs}
            id={inputId}
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={error || undefined}
            className={cn(
              "h-full min-w-0 flex-1 bg-transparent text-content-primary no-underline placeholder:text-content-tertiary focus:outline-none disabled:cursor-not-allowed theme-v2:disabled:text-content-disabled theme-v2:disabled:placeholder:text-content-disabled",
              INPUT_TYPOGRAPHY[size],
              "[&[type='search']::-webkit-search-cancel-button]:hidden [&[type='search']::-webkit-search-cancel-button]:appearance-none",
            )}
            {...props}
          />

          <SideLabel id={rightLabelId} size={size} align="right" disabled={disabled}>
            {rightLabel}
          </SideLabel>
          <TrailingAdornment rightIcon={rightIcon} validated={validated} disabled={disabled} />
          {action != null && (
            <span data-tf-interactive="" className="flex shrink-0 items-center">
              {action}
            </span>
          )}
        </div>

        {bottomText && (
          <TextFieldHelperText id={helperTextId} error={error}>
            {bottomText}
          </TextFieldHelperText>
        )}
      </div>
    );
  },
);

TextField.displayName = "TextField";
