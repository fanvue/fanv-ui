import * as React from "react";
import { cn } from "../../utils/cn";
import {
  FIELD_40_AUTOFILL_CLASSES,
  FIELD_40_TEXT_CLASSES,
  INPUT_FIELD_DISABLED_CLASSES,
  INPUT_FIELD_V2_FOCUS_CLASSES,
} from "../../utils/inputFieldClasses";
import { IconButton } from "../IconButton/IconButton";
import { CheckOutlineIcon } from "../Icons/CheckOutlineIcon";
import { CloseIcon } from "../Icons/CloseIcon";

/** Text area height in pixels. */
export type TextAreaSize = "48" | "40" | "32";

/** Box of a {@link TextArea}; see {@link TextAreaProps.variant}. */
export type TextAreaVariant = "default" | "bare";

export interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  /** Label text displayed above the textarea. Also used as the accessible name. */
  label?: string;
  /** Helper text displayed below the textarea. Replaced by `errorMessage` when `error` is `true`. */
  helperText?: string;
  /** Size preset: minimum height and typography. In the `bare` variant, typography only. @default "48" */
  size?: TextAreaSize;
  /**
   * The field's box.
   * - `"default"` — the bordered input field
   * - `"bare"` — no border, fill, focus ring or minimum height, with the text padded
   *   16px at the top and sides only, and the label, helper text and icons on the same
   *   16px inset: for a field inside a box the consumer draws, such as a composer whose
   *   actions sit under the text. That box shows the field's states, for example with
   *   `focus-within`, `has-[textarea[aria-invalid]]` and `has-[textarea:disabled]`. The
   *   text keeps the size's typography.
   *
   * @default "default"
   */
  variant?: TextAreaVariant;
  /** Whether the text area is in an error state. @default false */
  error?: boolean;
  /** Error message displayed below the textarea. Shown instead of `helperText` when `error` is `true`. */
  errorMessage?: string;
  /** Whether the text area is validated. @default false */
  validated?: boolean;
  /** Whether the text area stretches to fill its container width. @default false */
  fullWidth?: boolean;
  /** Whether to show a clear button when text is present. @default false */
  showClearButton?: boolean;
  /** Callback fired when the clear button is clicked. Note: `onChange` is also called with an empty value when clearing. */
  onClear?: () => void;
  /** Minimum number of rows (lines) for the textarea. */
  minRows?: number;
  /** Maximum number of rows (lines) for the textarea. */
  maxRows?: number;
  /** Whether the textarea can be resized by the user. @default true */
  resizable?: boolean;
}

const CONTAINER_MIN_HEIGHT: Record<TextAreaSize, string> = {
  "48": "min-h-12",
  "40": "min-h-10",
  "32": "min-h-8",
};

const TEXTAREA_TYPOGRAPHY: Record<TextAreaSize, string> = {
  "48": "typography-body-default-16px-regular autofill-body-lg",
  "40": `${FIELD_40_TEXT_CLASSES} ${FIELD_40_AUTOFILL_CLASSES}`,
  "32": "typography-body-small-14px-regular autofill-body-md",
};

/** Vertical padding of the default field: its class, and its top plus bottom in pixels for the `maxRows` cap. */
const PADDING_VERTICAL: Record<TextAreaSize, { className: string; blockPx: number }> = {
  // py-2 = 8px, py-3 = 12px, py-4 = 16px
  "48": { className: "py-3", blockPx: 24 },
  "40": { className: "py-4", blockPx: 32 },
  "32": { className: "py-2", blockPx: 16 },
};

const PADDING_HORIZONTAL: Record<TextAreaSize, string> = {
  "48": "px-4",
  "40": "px-4",
  "32": "px-3",
};

const PADDING_RIGHT_WITH_CLEAR: Record<TextAreaSize, string> = {
  "48": "pr-11",
  "40": "pr-11",
  "32": "pr-10",
};

const CLEAR_BUTTON_RIGHT: Record<TextAreaSize, string> = {
  "48": "right-4 top-3",
  "40": "right-4 top-4",
  "32": "right-3 top-2",
};

/**
 * The `bare` variant's 16px inset, the same at every size: the text's padding (with its
 * top plus bottom in pixels for the `maxRows` cap), the room it leaves for the clear
 * button, where the icons sit, the label 16px in from the box's top with the text's own
 * 16px below it, and the helper text inset.
 */
const BARE = {
  textarea: "block px-4 pt-4 pb-0",
  blockPx: 16,
  withClearButton: "pr-11",
  icon: "right-4 top-4",
  label: "px-4 pt-4 pb-0",
  inset: "px-4",
};

function getContainerClassName(
  size: TextAreaSize,
  error: boolean,
  disabled: boolean | undefined,
  isBare: boolean,
) {
  if (isBare) {
    return cn("relative", disabled && "opacity-50 theme-v2:opacity-100");
  }
  return cn(
    "relative rounded-sm border bg-inputs-inputs-primary after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] has-focus-visible:outline-none has-focus-visible:after:shadow-focus-ring motion-safe:transition-colors",
    error ? "border-error-content" : ["border-border-input", INPUT_FIELD_V2_FOCUS_CLASSES],
    !disabled && !error && "hover:border-border-input-hover",
    CONTAINER_MIN_HEIGHT[size],
    disabled && INPUT_FIELD_DISABLED_CLASSES,
  );
}

function getTextareaClassName(
  size: TextAreaSize,
  hasClearButton: boolean,
  hasMinRows: boolean,
  resizable: boolean,
  isBare: boolean,
) {
  return cn(
    "h-full w-full bg-transparent text-content-primary no-underline placeholder:text-content-tertiary focus:outline-none disabled:cursor-not-allowed theme-v2:disabled:text-content-disabled theme-v2:disabled:placeholder:text-content-disabled",
    resizable ? "resize-y" : "resize-none",
    !hasMinRows && !isBare && "min-h-[80px]",
    TEXTAREA_TYPOGRAPHY[size],
    isBare ? BARE.textarea : [PADDING_VERTICAL[size].className, PADDING_HORIZONTAL[size]],
    hasClearButton && (isBare ? BARE.withClearButton : PADDING_RIGHT_WITH_CLEAR[size]),
  );
}

function TextAreaHelperText({
  id,
  error,
  isBare,
  children,
}: {
  id: string;
  error: boolean;
  isBare: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      id={id}
      className={cn(
        "typography-description-12px-regular pt-2",
        error ? "text-error-content" : "text-content-tertiary",
        isBare && BARE.inset,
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
        "TextArea: no accessible name provided. Pass a `label`, `aria-label`, or `aria-labelledby` prop.",
      );
    }
  }
}

/**
 * Max height for `maxRows` rows plus the vertical padding. Rows are in `lh` so the cap follows
 * the text's line height, which differs by size and, at 40px, on touch screens.
 */
function calculateMaxHeight(
  size: TextAreaSize,
  isBare: boolean,
  maxRows?: number,
): string | undefined {
  if (!maxRows) return undefined;

  const blockPx = isBare ? BARE.blockPx : PADDING_VERTICAL[size].blockPx;

  return `calc(${maxRows}lh + ${blockPx}px)`;
}

function getVariantLayout(size: TextAreaSize, variant: TextAreaVariant, maxRows?: number) {
  const isBare = variant === "bare";
  return {
    isBare,
    maxHeight: calculateMaxHeight(size, isBare, maxRows),
    iconPosition: isBare ? BARE.icon : CLEAR_BUTTON_RIGHT[size],
    labelClassName: cn(
      "typography-description-12px-semibold pb-2 text-content-primary",
      isBare && BARE.label,
    ),
  };
}

function useTextAreaValue(
  value: React.TextareaHTMLAttributes<HTMLTextAreaElement>["value"],
  defaultValue: React.TextareaHTMLAttributes<HTMLTextAreaElement>["defaultValue"],
  showClearButton: boolean,
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>,
  onClear?: () => void,
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>,
) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
  const resolvedValue = value !== undefined ? value : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInternalValue(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    setInternalValue("");

    if (onChange && textareaRef?.current) {
      const syntheticEvent = {
        target: { ...textareaRef.current, value: "" },
        currentTarget: { ...textareaRef.current, value: "" },
      } as React.ChangeEvent<HTMLTextAreaElement>;
      onChange(syntheticEvent);
    }

    onClear?.();
  };

  return {
    resolvedValue,
    displayValue: showClearButton ? resolvedValue : value,
    resolvedDefaultValue: showClearButton ? undefined : defaultValue,
    handleChange,
    handleClear,
  };
}

/**
 * A multi-line text input with optional label, helper/error text, and clear button.
 *
 * Provide at least one of `label`, `aria-label`, or `aria-labelledby` for
 * accessibility — a console warning is emitted in development if none are set.
 *
 * @example
 * ```tsx
 * <TextArea
 *   label="Description"
 *   placeholder="Enter your description..."
 *   showClearButton
 *   error={!!descError}
 *   errorMessage={descError}
 * />
 * ```
 */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      helperText,
      size = "48",
      variant = "default",
      error = false,
      errorMessage,
      validated = false,
      className,
      id,
      disabled,
      fullWidth = false,
      showClearButton = false,
      onClear,
      value,
      defaultValue,
      onChange,
      minRows,
      maxRows,
      resizable = false,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperTextId = `${inputId}-helper`;
    const bottomText = error && errorMessage ? errorMessage : helperText;
    const { isBare, maxHeight, iconPosition, labelClassName } = getVariantLayout(
      size,
      variant,
      maxRows,
    );

    const internalRef = React.useRef<HTMLTextAreaElement>(null);

    const { resolvedValue, displayValue, resolvedDefaultValue, handleChange, handleClear } =
      useTextAreaValue(value, defaultValue, showClearButton, onChange, onClear, internalRef);

    const mergedRef = (node: HTMLTextAreaElement | null) => {
      internalRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node;
      }
    };

    const showClear = showClearButton && resolvedValue !== "" && !disabled;
    const showValidated = validated && !showClear;
    const ariaDescribedBy = bottomText ? helperTextId : undefined;
    const textareaStyle = maxHeight ? { maxHeight } : undefined;

    warnMissingAccessibleName(label, props["aria-label"], props["aria-labelledby"]);

    return (
      <div
        className={cn("flex flex-col", fullWidth && "w-full", className)}
        data-disabled={disabled ? "" : undefined}
        data-error={error ? "" : undefined}
      >
        {label && (
          <label htmlFor={inputId} className={labelClassName}>
            {label}
          </label>
        )}

        <div className={getContainerClassName(size, error, disabled, isBare)}>
          <textarea
            ref={mergedRef}
            id={inputId}
            disabled={disabled}
            aria-describedby={ariaDescribedBy}
            aria-invalid={error || undefined}
            className={getTextareaClassName(size, showClear, !!minRows, resizable, isBare)}
            value={displayValue}
            defaultValue={resolvedDefaultValue}
            onChange={handleChange}
            rows={minRows}
            style={textareaStyle}
            {...props}
          />

          {showClear && (
            <IconButton
              variant="tertiary"
              size="24"
              icon={<CloseIcon />}
              aria-label="Clear text"
              onClick={handleClear}
              className={cn(
                "absolute flex size-5 items-center justify-center self-end",
                iconPosition,
              )}
            />
          )}
          {showValidated && (
            <div
              className={cn(
                "pointer-events-none absolute flex size-5 items-center justify-center",
                iconPosition,
              )}
            >
              <CheckOutlineIcon className="text-success-content" />
            </div>
          )}
        </div>

        {bottomText && (
          <TextAreaHelperText id={helperTextId} error={error} isBare={isBare}>
            {bottomText}
          </TextAreaHelperText>
        )}
      </div>
    );
  },
);

TextArea.displayName = "TextArea";
