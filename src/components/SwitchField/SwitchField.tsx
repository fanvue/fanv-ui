import * as React from "react";
import { cn } from "../../utils/cn";
import { InfoCircleIcon } from "../Icons/InfoCircleIcon";
import { Switch, type SwitchSize } from "../Switch/Switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../Tooltip/Tooltip";

/** Side on which the switch toggle is positioned relative to the label. */
export type SwitchFieldOrientation = "right" | "left";

/** Font weight of the {@link SwitchField} label. */
export type SwitchFieldLabelWeight = "semibold" | "regular";

const LABEL_TYPOGRAPHY: Record<SwitchSize, Record<SwitchFieldLabelWeight, string>> = {
  default: {
    semibold: "typography-body-default-16px-semibold",
    regular: "typography-body-default-16px-regular",
  },
  small: {
    semibold: "typography-body-small-14px-semibold",
    regular: "typography-body-small-14px-regular",
  },
  xsmall: {
    semibold: "typography-body-small-14px-semibold",
    regular: "typography-body-small-14px-regular",
  },
};

/** Centres an xsmall switch on its label row, which an info icon makes 22px tall instead of 18px. */
function getSwitchOffset(size: SwitchSize, hasInfo: boolean) {
  if (size !== "xsmall") {
    return undefined;
  }
  return hasInfo ? "mt-0.75" : "mt-0.25";
}

export interface SwitchFieldProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Switch>, "size" | "className"> {
  /** Side on which the switch is placed relative to the label. @default "right" */
  orientation?: SwitchFieldOrientation;
  /**
   * Size variant of the switch and accompanying text. `"xsmall"` pairs the 32×16 switch
   * with a 14px label, centred on the label row. @default "default"
   */
  size?: SwitchSize;
  /** Label text displayed next to the switch. */
  label?: string;
  /** Font weight of the label. Settings rows use `"regular"`. @default "semibold" */
  labelWeight?: SwitchFieldLabelWeight;
  /** Descriptive text displayed below the label. */
  helperText?: string;
  /** Tooltip text shown when hovering the info icon next to the label. */
  infoText?: string;
  /** Accessible label for the info tooltip trigger button. Override for i18n.
   * @default "More information"
   */
  infoLabel?: string;
  /** Additional CSS class name for the outer wrapper. */
  className?: string;
}

/**
 * A labelled switch field with optional helper text and info tooltip. Composes
 * the {@link Switch} component with a `<label>` and description.
 *
 * @example
 * ```tsx
 * <SwitchField
 *   label="Notifications"
 *   helperText="Receive push notifications"
 *   checked={enabled}
 *   onCheckedChange={setEnabled}
 * />
 * ```
 */
export const SwitchField = React.forwardRef<React.ComponentRef<typeof Switch>, SwitchFieldProps>(
  (
    {
      className,
      orientation = "right",
      size = "default",
      label,
      labelWeight = "semibold",
      helperText,
      infoText,
      infoLabel = "More information",
      disabled,
      id: propId,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const id = propId ?? generatedId;
    const helperTextId = helperText ? `${id}-helper` : undefined;

    const switchElement = (
      <Switch
        ref={ref}
        id={id}
        size={size}
        disabled={disabled}
        aria-describedby={helperTextId}
        className={getSwitchOffset(size, !!infoText)}
        {...props}
      />
    );

    const labelContent = (label || helperText) && (
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col items-start",
          size === "default" ? "gap-1" : "gap-0.5",
        )}
      >
        {label && (
          <div className="flex items-center gap-1">
            <label
              htmlFor={id}
              className={cn(
                "cursor-pointer select-none text-content-primary",
                disabled && "cursor-not-allowed text-content-tertiary",
                LABEL_TYPOGRAPHY[size][labelWeight],
              )}
            >
              {label}
            </label>
            {infoText && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" aria-label={infoLabel} className="flex shrink-0 pt-0.5">
                      <InfoCircleIcon
                        aria-hidden="true"
                        className="size-5 text-content-secondary"
                      />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{infoText}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        )}
        {helperText && (
          <span
            id={helperTextId}
            className={cn(
              "text-content-secondary",
              disabled && "text-content-tertiary",
              size === "default"
                ? "typography-body-small-14px-regular"
                : "typography-description-12px-regular",
            )}
          >
            {helperText}
          </span>
        )}
      </div>
    );

    return (
      <div className={cn("flex items-start gap-2", disabled && "cursor-not-allowed", className)}>
        {orientation === "left" && switchElement}
        {labelContent}
        {orientation === "right" && switchElement}
      </div>
    );
  },
);

SwitchField.displayName = "SwitchField";
