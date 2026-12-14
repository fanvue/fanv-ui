import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as React from "react";
import { cn } from "../../utils/cn";

/** Placement of the radio button relative to its label. */
export type RadioLayout = "leading" | "trailing";

/** Visual style of the radio option. */
export type RadioVariant = "default" | "card";

export interface RadioProps
  extends Omit<React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>, "asChild"> {
  /** Size variant controlling label and helper text typography. @default "default" */
  size?: "default" | "small";
  /** Label text displayed next to the radio button. */
  label?: string;
  /** Descriptive text displayed below the label. */
  helperText?: string;
  /**
   * Placement of the radio button. `"leading"` renders it before the label;
   * `"trailing"` pushes it to the far end of the row (for list rows). @default "leading"
   */
  layout?: RadioLayout;
  /**
   * Optional avatar shown alongside the label, for options that represent a
   * person or account. Pass an {@link Avatar} sized to `32`.
   */
  avatar?: React.ReactNode;
  /**
   * `"card"` renders the whole option as a selectable card: `label` as the title,
   * `helperText` as the description and `icon` at the trailing edge, with a ring
   * when selected. `size`, `layout` and `avatar` apply to `"default"` only. @default "default"
   */
  variant?: RadioVariant;
  /** Trailing icon for the `"card"` variant, e.g. a 24px icon. Decorative: hidden from screen readers. */
  icon?: React.ReactNode;
}

type RadioCardProps = Omit<RadioProps, "size" | "layout" | "avatar" | "variant"> & { id: string };

const RadioCard = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioCardProps
>(({ className, label, helperText, icon, id, ...props }, ref) => {
  const labelId = `${id}-label`;
  const helperTextId = `${id}-helper`;
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      id={id}
      data-testid="radio"
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={helperText ? helperTextId : undefined}
      className={cn(
        "group flex w-full cursor-pointer items-center gap-4 rounded-md bg-surface-primary p-4 text-left shadow-sm ring-1 ring-border-primary ring-inset transition-colors focus-visible:shadow-focus-ring focus-visible:outline-hidden focus-visible:ring-transparent disabled:cursor-not-allowed data-[state=checked]:not-focus-visible:ring-border-selected forced-colors:border forced-colors:data-[state=checked]:border-3",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1 break-words">
        {label && (
          <span
            id={labelId}
            className="typography-body-default-16px-semibold text-content-primary group-disabled:text-content-tertiary"
          >
            {label}
          </span>
        )}
        {helperText && (
          <span
            id={helperTextId}
            className="typography-body-small-14px-regular text-content-secondary group-disabled:text-content-tertiary"
          >
            {helperText}
          </span>
        )}
      </span>
      {icon && (
        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center text-content-secondary group-disabled:text-content-tertiary group-enabled:group-data-[state=checked]:text-content-primary"
        >
          {icon}
        </span>
      )}
    </RadioGroupPrimitive.Item>
  );
});

RadioCard.displayName = "RadioCard";

/**
 * A single radio option within a {@link RadioGroup}. Supports leading or
 * trailing button placement, an optional avatar, a label, and helper text,
 * or a `"card"` variant where the whole card is the radio.
 *
 * @example
 * ```tsx
 * <RadioGroup value={value} onValueChange={setValue}>
 *   <Radio value="a" label="Option A" />
 *   <Radio value="b" label="Option B" layout="trailing" />
 * </RadioGroup>
 *
 * <RadioGroup value={type} onValueChange={setType} className="flex flex-col gap-3">
 *   <Radio variant="card" value="ai" label="I'm an AI creator" helperText="Your content is made using AI." icon={<AIIcon />} />
 * </RadioGroup>
 * ```
 */
export const Radio = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioProps
>(
  (
    {
      className,
      size = "default",
      label,
      helperText,
      layout = "leading",
      avatar,
      variant = "default",
      icon,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperTextId = `${inputId}-helper`;

    if (variant === "card") {
      return (
        <RadioCard
          ref={ref}
          id={inputId}
          label={label}
          helperText={helperText}
          icon={icon}
          className={className}
          {...props}
        />
      );
    }

    const hasContent = Boolean(label || helperText || avatar);
    // Avatar + helper text reads better centered as a group; otherwise align to the first line.
    const centerWithAvatar = Boolean(avatar && helperText);

    const button = (
      <RadioGroupPrimitive.Item
        ref={ref}
        id={inputId}
        data-testid="radio"
        aria-describedby={helperText ? helperTextId : undefined}
        className={cn(
          "relative h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-content-primary bg-transparent transition-colors hover:bg-brand-primary-muted focus-visible:shadow-focus-ring focus-visible:outline-none not-disabled:active:bg-brand-primary-muted disabled:cursor-not-allowed disabled:border-neutral-alphas-600 disabled:bg-transparent data-[state=checked]:border-content-primary data-[state=checked]:bg-transparent",
          hasContent &&
            !centerWithAvatar &&
            (avatar ? "mt-2" : size === "small" ? "mt-px" : "mt-1"),
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="absolute inset-0 flex items-center justify-center">
          <span className="size-2 rounded-full bg-content-primary group-has-disabled:bg-neutral-alphas-600" />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
    );

    const content = hasContent && (
      <div
        className={cn(
          "flex min-w-0 flex-1 gap-3",
          centerWithAvatar ? "items-center" : "items-start",
        )}
      >
        {avatar && (
          <span className="shrink-0 group-has-disabled:opacity-60" aria-hidden="true">
            {avatar}
          </span>
        )}
        {(label || helperText) && (
          <div className={cn("flex flex-col gap-0.5", avatar && !centerWithAvatar && "pt-1")}>
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  "cursor-pointer select-none text-content-primary group-has-disabled:cursor-not-allowed group-has-disabled:text-content-tertiary",
                  size === "small"
                    ? "typography-body-small-14px-semibold"
                    : "typography-body-default-16px-semibold",
                )}
              >
                {label}
              </label>
            )}
            {helperText && (
              <span
                id={helperTextId}
                className={cn(
                  "text-content-secondary group-has-disabled:cursor-not-allowed group-has-disabled:text-content-tertiary",
                  size === "small"
                    ? "typography-body-small-14px-semibold"
                    : "typography-description-12px-regular",
                )}
              >
                {helperText}
              </span>
            )}
          </div>
        )}
      </div>
    );

    return (
      <div
        className={cn(
          "group gap-3",
          // Full width only for trailing (button to far end); leading keeps intrinsic width for inline groups.
          layout === "trailing" ? "flex w-full" : "inline-flex",
          centerWithAvatar ? "items-center" : "items-start",
          className,
        )}
      >
        {layout === "leading" && button}
        {content}
        {layout === "trailing" && button}
      </div>
    );
  },
);

Radio.displayName = "Radio";
