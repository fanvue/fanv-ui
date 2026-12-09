import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as React from "react";
import { cn } from "../../utils/cn";
import { FLOATING_CONTENT_COLLISION_PADDING } from "../../utils/floatingContentCollisionPadding";
import { useSuppressClickAfterDrag } from "../../utils/useSuppressClickAfterDrag";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { CloseIcon } from "../Icons/CloseIcon";

/** Props for the {@link InfoBox} root component. */
export interface InfoBoxProps extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Root> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
}

/** Root component that manages open/close state for an info box. */
export const InfoBox = PopoverPrimitive.Root;

/** Props for the {@link InfoBoxTrigger} component. */
export type InfoBoxTriggerProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger>;

/**
 * The element that triggers the info box on click.
 *
 * On touch / pen, a press-and-release that crosses a small movement threshold
 * is treated as a drag and the resulting synthetic click is suppressed —
 * defends against Android Chrome opening the popover on a scroll-drag-end.
 */
export const InfoBoxTrigger = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Trigger>,
  InfoBoxTriggerProps
>((props, ref) => <PopoverPrimitive.Trigger ref={ref} {...useSuppressClickAfterDrag(props)} />);
InfoBoxTrigger.displayName = "InfoBoxTrigger";

/** Action button with a label and click handler. */
interface InfoBoxButtonAction {
  label: string;
  onClick?: () => void;
}

/** Custom element rendered in place of the default action button. */
interface InfoBoxElementAction {
  element: React.ReactNode;
}

/** Action configuration for {@link InfoBoxContent}. */
export type InfoBoxAction = InfoBoxButtonAction | InfoBoxElementAction;

/** Size preset for {@link InfoBoxContent}. */
export type InfoBoxSize = "default" | "compact";

export interface InfoBoxContentProps
  extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
  /**
   * `default` is the full card. `compact` is a single line (2–3 words) with the
   * close button beside it; `heading`, `icon`, `pill` and actions are ignored.
   * @default "default"
   */
  size?: InfoBoxSize;
  /** Whether to show the directional arrow pointer. @default true */
  showArrow?: boolean;
  /** Heading text rendered at the top of the info box. */
  heading?: React.ReactNode;
  /**
   * Icon element displayed to the left of the heading.
   * @deprecated The V2 New Feature design has no icon. Leave it out.
   */
  icon?: React.ReactNode;
  /**
   * Pill or badge element displayed to the right of the heading.
   * @deprecated The V2 New Feature design has no pill. Leave it out.
   */
  pill?: React.ReactNode;
  /** Primary action button. */
  primaryAction?: InfoBoxAction;
  /** Secondary action button (ghost). */
  secondaryAction?: InfoBoxAction;
  /** Shown at the start of the actions row, e.g. a step counter such as "1 of 3". */
  status?: React.ReactNode;
  /** Shows a close button in the top-right corner. Pair with `closeLabel`. */
  onClose?: () => void;
  /** Accessible name of the close button. @default "Close" */
  closeLabel?: string;
}

const ActionButton = ({
  action,
  variant,
}: {
  action: InfoBoxAction;
  variant: "primary" | "tertiary";
}) =>
  "element" in action ? (
    action.element
  ) : (
    <Button variant={variant} negative size="24" onClick={action.onClick}>
      {action.label}
    </Button>
  );

const CloseButton = ({ label, onClose }: { label: string; onClose: () => void }) => (
  <PopoverPrimitive.Close asChild>
    <IconButton
      variant="tertiary"
      negative
      size="24"
      icon={<CloseIcon />}
      aria-label={label}
      onClick={onClose}
      className="-my-0.5 shrink-0"
    />
  </PopoverPrimitive.Close>
);

interface FullBodyProps
  extends Pick<
    InfoBoxContentProps,
    "heading" | "icon" | "pill" | "primaryAction" | "secondaryAction" | "status" | "children"
  > {
  headingId: string;
  bodyId: string;
  close: React.ReactNode;
}

const FullHeader = ({
  heading,
  icon,
  pill,
  headingId,
}: Pick<FullBodyProps, "heading" | "icon" | "pill" | "headingId">) => (
  <div className="flex items-center gap-2">
    {icon && <div className="size-5 shrink-0">{icon}</div>}
    {heading && (
      <p
        id={headingId}
        className="typography-body-small-14px-semibold line-clamp-2 min-w-0 flex-1 text-content-primary-inverted"
      >
        {heading}
      </p>
    )}
    {pill && <div className="shrink-0">{pill}</div>}
  </div>
);

const FullActions = ({
  primaryAction,
  secondaryAction,
  status,
}: Pick<FullBodyProps, "primaryAction" | "secondaryAction" | "status">) => (
  <div className="flex items-center gap-2">
    {status && (
      <div className="typography-body-small-14px-regular min-w-0 flex-1 text-content-secondary-inverted">
        {status}
      </div>
    )}
    <div className="ml-auto flex items-center gap-2">
      {secondaryAction && <ActionButton action={secondaryAction} variant="tertiary" />}
      {primaryAction && <ActionButton action={primaryAction} variant="primary" />}
    </div>
  </div>
);

const FullBody = ({
  heading,
  icon,
  pill,
  primaryAction,
  secondaryAction,
  status,
  children,
  headingId,
  bodyId,
  close,
}: FullBodyProps) => {
  const hasHeader = icon !== undefined || heading !== undefined || pill !== undefined;
  const hasActions =
    primaryAction !== undefined || secondaryAction !== undefined || status !== undefined;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {hasHeader && (
            <FullHeader heading={heading} icon={icon} pill={pill} headingId={headingId} />
          )}
          {children && (
            <div
              id={bodyId}
              className={cn(
                heading
                  ? "typography-description-12px-regular text-content-secondary-inverted"
                  : "typography-body-small-14px-regular text-content-primary-inverted",
              )}
            >
              {children}
            </div>
          )}
        </div>
        {close}
      </div>
      {hasActions && (
        <FullActions
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          status={status}
        />
      )}
    </div>
  );
};

const Arrow = () => (
  <PopoverPrimitive.Arrow asChild width={16} height={8}>
    <svg viewBox="0 0 16 8" aria-hidden="true" className="-translate-y-[0.5px] overflow-visible">
      <path d="M0 0L8 8L16 0Z" className="fill-surface-primary-inverted" />
      <path
        d="M0 0L8 8L16 0"
        fill="none"
        strokeWidth={0.5}
        className="stroke-border-strong-inverted"
      />
    </svg>
  </PopoverPrimitive.Arrow>
);

export const InfoBoxContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  InfoBoxContentProps
>(
  (
    {
      className,
      size = "default",
      showArrow = true,
      sideOffset = 8,
      heading,
      icon,
      pill,
      primaryAction,
      secondaryAction,
      status,
      onClose,
      closeLabel = "Close",
      children,
      style,
      onOpenAutoFocus,
      onEscapeKeyDown,
      onInteractOutside,
      collisionPadding = FLOATING_CONTENT_COLLISION_PADDING,
      ...props
    },
    ref,
  ) => {
    const isCompact = size === "compact";
    const headingId = React.useId();
    const bodyId = React.useId();
    const labelId = heading && !isCompact ? headingId : children ? bodyId : undefined;
    const close = onClose ? <CloseButton label={closeLabel} onClose={onClose} /> : null;

    return (
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          style={{ zIndex: "var(--fanvue-ui-portal-z-index, 50)", ...style }}
          className={cn(
            "border-[0.5px] border-border-strong-inverted bg-surface-primary-inverted text-content-primary-inverted shadow-sm [--fv-focus-ring-color:var(--color-content-primary-inverted)]",
            isCompact &&
              "typography-description-12px-semibold flex max-w-[248px] items-center gap-1 rounded-xs py-1 pr-1 pl-3",
            !isCompact && "typography-body-small-14px-regular max-w-[296px] rounded-sm p-3",
            className,
          )}
          align="center"
          aria-labelledby={props["aria-label"] ? undefined : labelId}
          arrowPadding={12}
          onOpenAutoFocus={(e) => {
            // Prevent auto-focus stealing when opening — content is supplementary, not a dialog.
            e.preventDefault();
            onOpenAutoFocus?.(e);
          }}
          onEscapeKeyDown={(e) => {
            onEscapeKeyDown?.(e);
            if (!e.defaultPrevented) onClose?.();
          }}
          onInteractOutside={(e) => {
            onInteractOutside?.(e);
            if (!e.defaultPrevented) onClose?.();
          }}
          {...props}
        >
          {isCompact ? (
            <>
              <div id={bodyId} className="min-w-0 flex-1 truncate">
                {children}
              </div>
              {close}
            </>
          ) : (
            <FullBody
              heading={heading}
              icon={icon}
              pill={pill}
              primaryAction={primaryAction}
              secondaryAction={secondaryAction}
              status={status}
              headingId={headingId}
              bodyId={bodyId}
              close={close}
            >
              {children}
            </FullBody>
          )}
          {showArrow && <Arrow />}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    );
  },
);
InfoBoxContent.displayName = "InfoBoxContent";
