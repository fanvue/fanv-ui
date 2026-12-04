import * as SelectPrimitive from "@radix-ui/react-select";
import * as React from "react";
import { cn } from "@/utils/cn";
import { FLOATING_CONTENT_COLLISION_PADDING } from "@/utils/floatingContentCollisionPadding";
import {
  FLOATING_CONTENT_SURFACE_CLASS,
  FLOATING_CONTENT_Z_INDEX,
} from "@/utils/floatingContentSurface";
import { FIELD_40_TEXT_CLASSES } from "@/utils/inputFieldClasses";
import { CheckIcon } from "../Icons/CheckIcon";
import { ChevronDownIcon } from "../Icons/ChevronDownIcon";
import { IconDefaultsContext, NO_ICON_DEFAULTS } from "../Icons/IconDefaults";
import { MenuRowIcon } from "../Icons/MenuRowIcon";

/** Select field height in pixels. */
export type SelectSize = "48" | "40" | "32";

/**
 * Trigger style. `"default"` is the bordered input field; `"filled"` is the
 * V2 Table Tab Actions pill: a `background-secondary` fill with no border and a
 * centred `content-tertiary` label, for filters that sit beside a table or chart.
 */
export type SelectVariant = "default" | "filled";

/** Trigger surface of a {@link Select}; see {@link SelectProps.surface}. */
export type SelectSurface = "primary" | "elevated";

type SelectContextValue = {
  size: SelectSize;
  error: boolean;
  disabled?: boolean;
};

const SelectContext = React.createContext<SelectContextValue>({
  size: "48",
  error: false,
});

const TRIGGER_HEIGHT: Record<SelectSize, string> = {
  "48": "h-12",
  "40": "h-10",
  "32": "h-8",
};

const TRIGGER_PADDING_X: Record<SelectSize, string> = {
  "48": "px-4",
  "40": "px-4",
  "32": "px-3",
};

const TRIGGER_GAP: Record<SelectSize, string> = {
  "48": "gap-3",
  "40": "gap-3",
  "32": "gap-2",
};

const TRIGGER_TYPOGRAPHY: Record<SelectSize, string> = {
  "48": "typography-body-default-16px-regular",
  "40": FIELD_40_TEXT_CLASSES,
  "32": "typography-body-small-14px-regular",
};

export interface SelectProps extends Omit<SelectPrimitive.SelectProps, "dir"> {
  /** Label text displayed above the trigger. Also used as the accessible name. */
  label?: string;
  /** Accessible name applied directly to the trigger button when no visible `label` is provided. */
  "aria-label"?: string;
  /** ID of an external element that labels the trigger button. */
  "aria-labelledby"?: string;
  /** Helper text displayed below the trigger. Replaced by `errorMessage` when `error` is `true`. */
  helperText?: string;
  /** Height of the select field in pixels. @default "48" */
  size?: SelectSize;
  /** Trigger style. See {@link SelectVariant}. @default "default" */
  variant?: SelectVariant;
  /**
   * Trigger surface for the default variant.
   * - `"primary"` — the page surface with an input border
   * - `"elevated"` — `Inputs Elevated` with no resting border, for a select on a card
   *   or modal whose own surface matches the primary input
   *
   * @default "primary"
   */
  surface?: SelectSurface;
  /** Whether the field is in an error state. @default false */
  error?: boolean;
  /** Error message displayed below the trigger. Shown instead of `helperText` when `error` is `true`. */
  errorMessage?: string;
  /** Placeholder shown when no value is selected. */
  placeholder?: string;
  /** Icon element displayed at the left side of the trigger. */
  leftIcon?: React.ReactNode;
  /** Whether the field stretches to fill its container width. @default false */
  fullWidth?: boolean;
  /** Wraps the `className` of the outermost container div. */
  className?: string;
  /** HTML `id` applied to the trigger button. Auto-generated if omitted. */
  id?: string;
}

const FOCUS_RING_CLASSES = "focus-visible:shadow-focus-ring";

/**
 * Focus of an elevated trigger in error: the 1px error ring outside the 2px focus ring,
 * as on the bordered surface. Both are box shadows, so they share one value.
 */
const ELEVATED_ERROR_FOCUS_CLASSES =
  "focus-visible:shadow-[inset_0_0_0_1px_var(--color-error-content),inset_0_0_0_3px_var(--fv-focus-ring-color)]";

/** Fill, border, focus and state classes of the trigger for its variant and surface. */
function getTriggerSurfaceClasses(
  isFilled: boolean,
  surface: SelectSurface,
  error: boolean,
  disabled: boolean | undefined,
) {
  if (isFilled) {
    return [
      "justify-center bg-background-secondary text-content-tertiary",
      FOCUS_RING_CLASSES,
      error ? "border-error-content" : "border-transparent",
      !disabled && !error && "hover:bg-neutral-alphas-100 data-[state=open]:bg-neutral-alphas-100",
    ];
  }
  if (surface === "elevated") {
    return [
      "justify-between border-0 bg-inputs-inputs-elevated",
      error
        ? [
            "shadow-[inset_0_0_0_1px_var(--color-error-content)]",
            disabled ? "theme-v2:shadow-none" : ELEVATED_ERROR_FOCUS_CLASSES,
          ]
        : [
            FOCUS_RING_CLASSES,
            !disabled && [
              "hover:not-focus-visible:not-data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
              "theme-v2:focus-visible:shadow-[inset_0_0_0_1px_var(--color-border-selected)] theme-v2:data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-selected)]",
            ],
          ],
    ];
  }
  return [
    "justify-between bg-inputs-inputs-primary",
    FOCUS_RING_CLASSES,
    error ? "border-error-content" : "border-border-input",
    !disabled &&
      !error && [
        "hover:border-border-input-hover data-[state=open]:border-border-input-hover",
        "theme-v2:focus-visible:border-border-selected theme-v2:focus-visible:shadow-none theme-v2:data-[state=open]:border-border-selected",
      ],
  ];
}

/**
 * A select field with optional label, helper/error text, and an icon slot,
 * built on Radix UI Select for full accessibility and keyboard navigation.
 *
 * Pair with {@link SelectContent} and {@link SelectItem} to provide options.
 *
 * @example
 * ```tsx
 * <Select label="Country" placeholder="Select a country">
 *   <SelectContent>
 *     <SelectItem value="us">United States</SelectItem>
 *     <SelectItem value="uk">United Kingdom</SelectItem>
 *   </SelectContent>
 * </Select>
 * ```
 */
export const Select = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectProps
>(
  (
    {
      label,
      helperText,
      size = "48",
      variant = "default",
      surface = "primary",
      error = false,
      errorMessage,
      placeholder,
      leftIcon,
      fullWidth = false,
      className,
      id,
      disabled,
      children,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const triggerId = id ?? generatedId;
    const helperTextId = `${triggerId}-helper`;
    const bottomText = error && errorMessage ? errorMessage : helperText;
    const isFilled = variant === "filled";

    return (
      <SelectContext.Provider value={{ size, error, disabled }}>
        <div
          className={cn("flex flex-col", fullWidth && "w-full", className)}
          data-disabled={disabled ? "" : undefined}
          data-error={error ? "" : undefined}
        >
          {label && (
            <label
              htmlFor={triggerId}
              className="typography-description-12px-semibold pb-2 text-content-primary"
            >
              {label}
            </label>
          )}

          <SelectPrimitive.Root disabled={disabled} {...props}>
            <SelectPrimitive.Trigger
              ref={ref}
              id={triggerId}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledby}
              aria-describedby={bottomText ? helperTextId : undefined}
              aria-invalid={error || undefined}
              className={cn(
                "flex w-full cursor-pointer items-center rounded-sm border outline-none motion-safe:transition-colors",
                TRIGGER_HEIGHT[size],
                isFilled ? "px-2" : TRIGGER_PADDING_X[size],
                TRIGGER_GAP[size],
                TRIGGER_TYPOGRAPHY[size],
                getTriggerSurfaceClasses(isFilled, surface, error, disabled),
                disabled && "cursor-not-allowed opacity-50",
              )}
            >
              <div className="flex min-w-0 items-center gap-2">
                {leftIcon && (
                  <span
                    className="flex size-5 shrink-0 items-center justify-center text-content-secondary"
                    data-testid="left-icon"
                  >
                    {leftIcon}
                  </span>
                )}
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate [&>[data-placeholder]]:text-content-tertiary",
                    isFilled
                      ? "text-center text-content-tertiary"
                      : "text-left text-content-primary",
                  )}
                >
                  <SelectPrimitive.Value placeholder={placeholder} />
                </span>
              </div>

              <SelectPrimitive.Icon asChild>
                <ChevronDownIcon size={isFilled ? 16 : 24} className="shrink-0" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>

            {children}
          </SelectPrimitive.Root>

          {bottomText && (
            <p
              id={helperTextId}
              className={cn(
                "typography-description-12px-regular px-2 pt-1 pb-0.5",
                error ? "text-error-content" : "text-content-secondary",
              )}
            >
              {bottomText}
            </p>
          )}
        </div>
      </SelectContext.Provider>
    );
  },
);

Select.displayName = "Select";

export interface SelectContentProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> {}

/**
 * The list's scroll area. It marks itself `data-interacted` once the person moves the
 * pointer or presses a key in it, which lets the selected row's v2 hover fill wait for
 * real input (see {@link CHECKED_V2_CLASSES}). Radix mounts it afresh on every open, so
 * each open starts unmarked.
 */
function SelectViewport({ children }: { children: React.ReactNode }) {
  const [interacted, setInteracted] = React.useState(false);
  const markInteracted = () => {
    if (!interacted) setInteracted(true);
  };
  return (
    <SelectPrimitive.Viewport
      data-interacted={interacted ? "" : undefined}
      onPointerMove={markInteracted}
      onKeyDown={markInteracted}
      className="group/select flex max-h-[var(--radix-select-content-available-height)] flex-col gap-0.5 overflow-y-auto p-2"
    >
      {children}
    </SelectPrimitive.Viewport>
  );
}

/**
 * The dropdown panel rendered inside a portal. Place {@link SelectItem} elements
 * (and optionally {@link SelectGroup} / {@link SelectLabel}) as children.
 */
export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  SelectContentProps
>(
  (
    {
      className,
      children,
      position = "popper",
      sideOffset = 4,
      collisionPadding = FLOATING_CONTENT_COLLISION_PADDING,
      style,
      ...props
    },
    ref,
  ) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        position={position}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        style={{ zIndex: FLOATING_CONTENT_Z_INDEX, ...style }}
        className={cn(
          FLOATING_CONTENT_SURFACE_CLASS,
          "relative w-max min-w-(--radix-select-trigger-width) max-w-(--radix-select-content-available-width) overflow-hidden",
          "data-[state=closed]:animate-out data-[state=open]:animate-in",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
          className,
        )}
        {...props}
      >
        <SelectViewport>
          {/* A select opened from inside a menu row must not inherit that row's icon defaults. */}
          <IconDefaultsContext.Provider value={NO_ICON_DEFAULTS}>
            {children}
          </IconDefaultsContext.Provider>
        </SelectViewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);

SelectContent.displayName = "SelectContent";

/** Dropdown row height in pixels, matching the V2 Menu Item spec. */
export type SelectItemSize = "40" | "32";

const ITEM_SIZE_CLASSES: Record<SelectItemSize, string> = {
  "40": "min-h-10 py-2 typography-body-small-14px-regular",
  "32": "min-h-8 py-[7px] typography-body-small-14px-regular",
};

const ITEM_DESCRIPTION_TYPOGRAPHY: Record<SelectItemSize, string> = {
  "40": "typography-body-small-14px-regular",
  "32": "typography-description-12px-regular",
};

export interface SelectItemProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> {
  /** Row height. Defaults to the parent {@link Select} size (`48`/`40` → `40`, `32` → `32`). */
  size?: SelectItemSize;
  /**
   * Icon (or other node) rendered before the label. Ignored when {@link SelectItemProps.avatar} is set.
   * Treated like `DropdownMenuItem`'s icons: a 16px box in `Icons/Secondary`, prop-based icons filled at 16px
   * unless they set `filled` or `size` themselves.
   */
  leadingIcon?: React.ReactNode;
  /**
   * Leading avatar rendered in place of {@link SelectItemProps.leadingIcon}, for rows
   * representing a person or account. Pass an `Avatar` sized to `24`. Takes precedence over `leadingIcon`.
   */
  avatar?: React.ReactNode;
  /** Optional secondary text rendered on a second line below the label. */
  description?: React.ReactNode;
}

/**
 * Whether a `ReactNode` will actually render. Excludes `null`/`undefined` and
 * booleans so short-circuit props (e.g. `description={cond && "…"}`) don't flip
 * the item into a two-line/avatar layout when they resolve to `false`.
 */
function isRenderableNode(node: React.ReactNode): boolean {
  return node !== null && node !== undefined && typeof node !== "boolean";
}

/**
 * Under the v2 palette a selected option's `Menu Item Selected` fill is inverted, so its
 * content inverts too. Radix focuses and highlights the selected option as the list opens,
 * so keyboard users start from it. Until the person moves the pointer or presses a key in
 * the list, the selected row keeps its own fill; after that a highlighted one moves to
 * `Menu Item Selected Hover` (see {@link SelectViewport}).
 */
const CHECKED_V2_CLASSES =
  "theme-v2:data-[state=checked]:text-content-primary-inverted theme-v2:data-[state=checked]:focus:bg-menu-item-selected theme-v2:data-[state=checked]:data-highlighted:bg-menu-item-selected theme-v2:group-data-[interacted]/select:data-[state=checked]:data-highlighted:bg-menu-item-selected-hover";

/**
 * A selected option's description under the v2 palette: inverted, and
 * `Menu Item Selected Hover Secondary` while the row shows its hover fill.
 */
const CHECKED_DESCRIPTION_V2_CLASSES =
  "theme-v2:group-data-[state=checked]:text-content-secondary-inverted theme-v2:group-data-[interacted]/select:group-data-[state=checked]:group-data-highlighted:text-menu-item-selected-hover-secondary";

/** A disabled selected option takes the library's Disabled state under the v2 palette, which has no fill. */
const CHECKED_DISABLED_V2_CLASSES = "theme-v2:data-[state=checked]:bg-transparent";

/**
 * An individual option inside {@link SelectContent}, following the V2 Menu Item spec.
 *
 * Supports a leading icon or avatar, an optional two-line layout via `description`,
 * and the standard hover / selected / disabled states. The selected row rests on
 * `Buttons/Navigation/Hover` with a semibold label and a trailing check; hovering
 * it shows `Interaction/Hover` like any other row. Under the v2 palette the fill is
 * inverted, with inverted content, and a highlighted selected row moves to `Menu Item
 * Selected Hover`. Under the v2 palette the list opens with the selected row on its own
 * fill: the hover fill waits until the person moves the pointer or presses a key. Rows do not shrink, so a
 * two-line row stays whole when the list scrolls.
 *
 * @example
 * ```tsx
 * <SelectItem value="jane" avatar={<Avatar size={24} fallback="JD" />} description="Product designer">
 *   Jane Doe
 * </SelectItem>
 * ```
 */
export const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  SelectItemProps
>(({ className, children, size, leadingIcon, avatar, description, disabled, ...props }, ref) => {
  const { size: triggerSize } = React.useContext(SelectContext);
  const itemSize: SelectItemSize = size ?? (triggerSize === "32" ? "32" : "40");
  const hasDescription = isRenderableNode(description);
  const hasAvatar = isRenderableNode(avatar);
  const hasLeadingIcon = isRenderableNode(leadingIcon);

  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        "group relative flex w-full shrink-0 cursor-pointer select-none gap-2 rounded-sm px-3 text-content-primary outline-none",
        hasDescription ? "items-start" : "items-center",
        ITEM_SIZE_CLASSES[itemSize],
        hasAvatar && !hasDescription && itemSize === "32" && "py-1",
        "data-[state=checked]:bg-menu-item-selected",
        "focus:bg-interaction-hover data-highlighted:bg-interaction-hover",
        "data-[state=checked]:focus:bg-interaction-hover data-[state=checked]:data-highlighted:bg-interaction-hover",
        disabled ? CHECKED_DISABLED_V2_CLASSES : CHECKED_V2_CLASSES,
        "data-disabled:pointer-events-none data-disabled:text-content-disabled",
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {hasAvatar ? (
        <span className={cn("shrink-0", disabled && "theme-v2:opacity-60")}>{avatar}</span>
      ) : (
        hasLeadingIcon && (
          // In the two-line row the icon centres on the 18px title line, as in DropdownMenuItem.
          <MenuRowIcon alignToTitle={hasDescription} invertWhenSelected={!disabled}>
            {leadingIcon}
          </MenuRowIcon>
        )
      )}

      {hasDescription ? (
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* A 14px semibold title over the regular description, matching DropdownMenuItem's two-line row. */}
          <span className="typography-body-small-14px-semibold truncate">
            <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
          </span>
          <span
            className={cn(
              "truncate text-content-secondary group-data-[disabled]:text-content-disabled",
              !disabled && CHECKED_DESCRIPTION_V2_CLASSES,
              ITEM_DESCRIPTION_TYPOGRAPHY[itemSize],
            )}
          >
            {description}
          </span>
        </span>
      ) : (
        <span className="min-w-0 flex-1 truncate group-data-[state=checked]:font-semibold">
          <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        </span>
      )}

      <SelectPrimitive.ItemIndicator
        className={cn(
          "ml-auto flex w-4 shrink-0 items-center justify-center",
          hasDescription ? "h-4.5 self-start" : "h-4",
        )}
      >
        <CheckIcon
          className={cn(
            "size-4 text-content-primary group-data-[disabled]:text-content-disabled",
            !disabled && "theme-v2:text-icons-primary-inverted",
          )}
        />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
});

SelectItem.displayName = "SelectItem";

/** Props for {@link SelectGroup}. */
export type SelectGroupProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Group>;

/**
 * Groups related {@link SelectItem} elements under a {@link SelectLabel}.
 */
export const SelectGroup = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Group>,
  SelectGroupProps
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Group ref={ref} className={cn("flex flex-col gap-0.5", className)} {...props} />
));
SelectGroup.displayName = "SelectGroup";

export interface SelectLabelProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label> {}

/**
 * A non-interactive label shown above a {@link SelectGroup}.
 */
export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  SelectLabelProps
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn(
      "typography-description-12px-semibold px-3 py-1.5 text-content-secondary",
      className,
    )}
    {...props}
  />
));

SelectLabel.displayName = "SelectLabel";

export interface SelectSeparatorProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator> {}

/** A horizontal rule that visually separates groups in {@link SelectContent}. */
export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  SelectSeparatorProps
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("my-1 h-px bg-neutral-alphas-200", className)}
    {...props}
  />
));

SelectSeparator.displayName = "SelectSeparator";
