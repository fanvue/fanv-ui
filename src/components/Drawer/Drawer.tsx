import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";
import { cn } from "../../utils/cn";
import { useDragToDismiss } from "../../utils/useDragToDismiss";
import { useSuppressClickAfterDrag } from "../../utils/useSuppressClickAfterDrag";
import { IconButton } from "../IconButton/IconButton";
import { ArrowLeftIcon } from "../Icons/ArrowLeftIcon";
import { CloseIcon } from "../Icons/CloseIcon";
import { withMorphPanel } from "../MorphPanel/MorphPanel";

/** The side from which the drawer slides in. */
export type DrawerPosition = "left" | "right" | "top" | "bottom";

/** Size presets for the drawer panel. Maps to max-width (left/right) or max-height (top/bottom). */
export type DrawerSize = "sm" | "md" | "lg" | "full";

/**
 * Visual treatment of the drawer panel.
 *
 * - `"panel"` (default) — the standard edge-anchored surface.
 * - `"sheet"` — a bottom-sheet treatment matching the modal surface: large
 *   top-only radius (32px), modal background/stroke, and menu blur+shadow.
 *   Intended for `position="bottom"`.
 * - `"menu"` — a floating menu near the bottom edge rather than a sheet fixed to
 *   it: inset from all three sides and rounded on every corner. Shares the modal
 *   surface with `"sheet"`; only the shape differs. Intended for
 *   `position="bottom"`.
 * - `"modal"` — the V2 Modal: a card floating 8px clear of the viewport edges,
 *   with the modal surface and stroke and a 32px radius, over the heavy overlay.
 *   Beside the page (`position="left"` or `"right"`) it is 440px wide with 24px
 *   padding; from the top or bottom it is the mobile modal, with 16px padding.
 * - `"page"` — a detail page that rises over the one behind it: the opaque page
 *   background, a 16px top radius, a stroke on the top and sides, and a 16px gap
 *   left above it so the page behind stays in view. It always runs to the bottom
 *   edge, so `size` is ignored. Its rise is slower than its fall, and both are
 *   dropped under reduced motion. It always rises from the bottom, so `position`
 *   is ignored too. It cannot be dragged down to dismiss, and it clips what
 *   overflows it, so give its body a scroll container (`min-h-0 flex-1
 *   overflow-y-auto`). Meant for wide viewports; on a phone, use `"sheet"`.
 */
export type DrawerVariant = "panel" | "sheet" | "menu" | "modal" | "page";

/**
 * Shared surface classes for the `"sheet"` variant. Mirrors the mobile sheet
 * treatment used by {@link Dialog} so bottom sheets are visually consistent.
 */
const SHEET_CLASSES =
  "rounded-t-xl border border-modal-stroke bg-modal-background shadow-blur-menu backdrop-blur-[4px]";

/**
 * Surface and inset for the `"menu"` variant. Same modal background and stroke as
 * a sheet — the design puts this panel on `background/secondary` with
 * `border/strong`, not on the lighter surface the trigger-anchored dropdown uses.
 * The 24px radius is the design's `rounded-lg`.
 *
 * The insets restate position on purpose — they override `SLIDE_CLASSES.bottom`,
 * which pins a sheet flush to the bottom edge at full width.
 */
const MENU_CLASSES =
  "inset-x-4 bottom-4 w-auto rounded-lg border border-modal-stroke bg-modal-background shadow-blur-menu backdrop-blur-[4px]";

/**
 * Surface of the `"modal"` variant (the V2 Modal): the modal background and stroke,
 * floating 8px clear of the viewport edges with every corner rounded.
 */
const MODAL_CLASSES =
  "rounded-xl border border-modal-stroke bg-modal-background shadow-blur-menu backdrop-blur-xs";

/**
 * Shape of the `"modal"` variant per position. The insets restate position on
 * purpose — they override `SLIDE_CLASSES`, which pin a panel flush to its edge.
 * Beside the page it is the 440px desktop modal with 24px padding, which wins
 * over the `size` preset; from the top or bottom it is the mobile modal, 8px in
 * from both sides and its edge (clear of the safe area) with 16px padding, its
 * height left to `size`.
 */
const MODAL_POSITION_CLASSES: Record<DrawerPosition, string> = {
  right: "inset-y-2 right-2 h-auto w-[calc(100%-1rem)] max-w-110 p-6",
  left: "inset-y-2 left-2 h-auto w-[calc(100%-1rem)] max-w-110 p-6",
  bottom: "inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px))] w-auto p-4",
  top: "inset-x-2 top-[calc(0.5rem+env(safe-area-inset-top,0px))] w-auto p-4",
};

/**
 * A full-height top or bottom modal stops 8px short of the opposite edge too, and
 * its cap also gives up the safe area its own edge clears, so the inset on that
 * side never pushes it off the screen.
 */
const MODAL_FULL_HEIGHT_CLASSES: Partial<Record<DrawerPosition, string>> = {
  bottom: "max-h-[calc(100%-1rem-env(safe-area-inset-bottom,0px))]",
  top: "max-h-[calc(100%-1rem-env(safe-area-inset-top,0px))]",
};

/**
 * Surface and shape of the `"page"` variant. `top-4` and `max-h-full` restate
 * position and size on purpose — the panel always spans from 16px below the top
 * edge to the bottom one, whatever `size` asks for. It spans the full width unless
 * the caller insets it, through `style` or `className`, to sit over one column.
 */
const PAGE_CLASSES =
  "top-4 max-h-full w-auto overflow-hidden rounded-t-md border border-b-0 border-modal-stroke bg-background-primary shadow-lg";

/**
 * Motion of the `"page"` variant, shared by its panel and overlay: a 300ms
 * decelerating rise and a 200ms accelerating fall, both dropped under reduced
 * motion. The reduced-motion classes carry the same `data-[state=…]` selector as
 * the `animate-in` and `animate-out` they cancel; a bare
 * `motion-reduce:animate-none` is less specific and loses to them.
 */
const PAGE_MOTION_CLASSES =
  "data-[state=open]:duration-300 data-[state=open]:ease-[cubic-bezier(0.32,0.72,0,1)] data-[state=closed]:duration-200 data-[state=closed]:ease-[cubic-bezier(0.32,0,0.67,0)] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

/**
 * Props for the {@link Drawer} root component.
 *
 * Inherits `open`, `onOpenChange`, and `defaultOpen` from Radix Dialog.Root.
 *
 * The Radix `modal` prop (default `true`) can also be passed to create a
 * non-modal drawer — useful for persistent side navigation that does not
 * block interaction with the rest of the page.
 *
 * **`overlay` behaviour:** When `overlay` is `false`, the component
 * automatically sets `modal={false}` on the underlying Radix Dialog.Root.
 * A modal dialog without a visible overlay is confusing because focus is
 * still trapped and scroll is blocked even though the page appears
 * interactive. Passing `modal={true}` explicitly will override this.
 */
export interface DrawerProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root> {
  /**
   * Whether the default {@link DrawerOverlay} is rendered.
   * When `false`, `modal` is automatically set to `false` as well
   * (unless explicitly overridden) so focus-trap and scroll-lock are disabled.
   * @default true
   */
  overlay?: boolean;
}

const DrawerContext = React.createContext<{ overlay: boolean }>({
  overlay: true,
});

/**
 * The open panel's variant, so {@link DrawerHeader} and {@link DrawerFooter} drop
 * their own padding inside a `"modal"`, whose panel already pads its content.
 */
const DrawerVariantContext = React.createContext<DrawerVariant>("panel");

/**
 * Root component that manages open/close state for a drawer.
 * Wraps Radix Dialog.Root.
 *
 * @example
 * ```tsx
 * <Drawer>
 *   <DrawerTrigger>Open</DrawerTrigger>
 *   <DrawerContent position="right">
 *     <DrawerHeader>
 *       <DrawerTitle>Settings</DrawerTitle>
 *       <DrawerDescription>Adjust your preferences.</DrawerDescription>
 *     </DrawerHeader>
 *     <p>Content goes here.</p>
 *     <DrawerFooter>
 *       <DrawerClose>Done</DrawerClose>
 *     </DrawerFooter>
 *   </DrawerContent>
 * </Drawer>
 * ```
 */
export function Drawer({ overlay = true, modal, children, ...props }: DrawerProps) {
  const resolvedModal = modal ?? (overlay ? undefined : false);
  return (
    <DrawerContext.Provider value={{ overlay }}>
      <DialogPrimitive.Root modal={resolvedModal} {...props}>
        {children}
      </DialogPrimitive.Root>
    </DrawerContext.Provider>
  );
}
Drawer.displayName = "Drawer";

/** Props for the {@link DrawerTrigger} component. */
export type DrawerTriggerProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>;

/**
 * The element that opens the drawer when clicked.
 *
 * On touch / pen, a press-and-release that crosses a small movement threshold
 * is treated as a drag and the resulting synthetic click is suppressed —
 * defends against Android Chrome opening the drawer on a scroll-drag-end.
 */
export const DrawerTrigger = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Trigger>,
  DrawerTriggerProps
>((props, ref) => <DialogPrimitive.Trigger ref={ref} {...useSuppressClickAfterDrag(props)} />);
DrawerTrigger.displayName = "DrawerTrigger";

/** Props for the {@link DrawerClose} component. */
export type DrawerCloseProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>;

/** Closes the drawer when clicked. Can be placed anywhere inside the drawer. */
export const DrawerClose = DialogPrimitive.Close;
DrawerClose.displayName = "DrawerClose";

/** Props for the {@link DrawerOverlay} component. */
export interface DrawerOverlayProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> {}

/**
 * A translucent backdrop rendered behind the drawer content.
 * Clicking the overlay closes the drawer by default.
 */
export const DrawerOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  DrawerOverlayProps
>(({ className, style, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    style={{ zIndex: "var(--fanvue-ui-portal-z-index, 50)", ...style }}
    className={cn(
      "fixed inset-0 bg-background-overlay-default",
      "data-[state=closed]:animate-out data-[state=open]:animate-in",
      "data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=closed]:ease-in",
      "data-[state=open]:fade-in-0 data-[state=open]:duration-200 data-[state=open]:ease-out",
      className,
    )}
    {...props}
  />
));
DrawerOverlay.displayName = "DrawerOverlay";

/**
 * Slide-in animation classes keyed by position.
 * Uses Tailwind animate utilities (animate-in / animate-out).
 */
const SLIDE_CLASSES: Record<DrawerPosition, string> = {
  right:
    "inset-y-0 right-0 h-full w-2/3 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
  left: "inset-y-0 left-0 h-full w-2/3 data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
  top: "inset-x-0 top-0 w-full data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
  bottom:
    "inset-x-0 bottom-0 w-full rounded-t-xs data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
};

/** Props for the {@link DrawerContent} component. */
export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /**
   * The edge from which the drawer slides in.
   *
   * Named `position` (rather than `side`) to avoid confusion with the CSS
   * `side` concept used by Radix Popover/Tooltip and to better convey the
   * spatial relationship of the drawer to the viewport.
   *
   * Ignored by `variant="page"`, which always rises from the bottom.
   *
   * @default "right"
   */
  position?: DrawerPosition;
  /**
   * Controls the maximum extent of the drawer panel.
   * For left/right drawers this sets `max-width`; for top/bottom it sets `max-height`.
   * Ignored by a left/right `variant="modal"`, which is always the 440px modal,
   * and by `variant="page"`, which always runs to the bottom edge.
   * @default "sm"
   */
  size?: DrawerSize;
  /**
   * Visual treatment of the panel. Use `"sheet"` (with `position="bottom"`) for
   * a bottom sheet with the modal surface treatment, `"menu"` for a floating
   * inset menu carrying the dropdown surface, `"modal"` for the V2 Modal: beside
   * the page on desktop, from the bottom on mobile, or `"page"` for a detail page
   * that rises from the bottom over the one behind it.
   * @default "panel"
   */
  variant?: DrawerVariant;
  /**
   * Whether to render the default {@link DrawerOverlay} behind the content.
   * Set to `false` to provide your own overlay or omit it entirely.
   *
   * Prefer setting `overlay` on the {@link Drawer} root instead so that
   * `modal` is also adjusted automatically.
   *
   * @default true
   */
  overlay?: boolean;
  /** Props forwarded to the default {@link DrawerOverlay} when `overlay` is `true`. */
  overlayProps?: DrawerOverlayProps;
  /**
   * Which view of a multi-step drawer is showing, in navigation order: a higher step is deeper.
   * When set, the children sit in a {@link MorphPanel}, so changing it morphs the panel to the new
   * view's height and slides the view in from the right going deeper or from the left going back.
   * Use it to turn a sheet into a deeper view in place rather than stacking a second sheet.
   * Children keep their state across steps, and focus moves to the new view's heading. Leave it
   * unset for a drawer with one view.
   *
   * Keep it a number for as long as the drawer is open: switching between a number and `undefined`
   * adds or removes the panel and remounts the children. Reset it after the close animation rather
   * than in `onOpenChange(false)`, or the drawer plays a step transition as it closes.
   */
  step?: number;
}

/**
 * The panel that slides in from the chosen edge. Renders inside a portal with
 * an overlay backdrop by default.
 *
 * Includes focus-trap, `aria-describedby`, and Escape-to-close from Radix Dialog.
 */
export const DrawerContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(
  (
    {
      className,
      position: positionProp,
      size = "sm",
      variant = "panel",
      overlay: overlayProp,
      overlayProps,
      step,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const ctx = React.useContext(DrawerContext);
    const overlay = overlayProp ?? ctx.overlay;
    const position = variant === "page" ? "bottom" : (positionProp ?? "right");
    const closeRef = React.useRef<HTMLButtonElement>(null);
    const contentProps = useDragToDismiss(
      {
        enabled: position === "bottom" && variant !== "page",
        onDismiss: () => closeRef.current?.click(),
      },
      props,
    );
    const isHorizontal = position === "left" || position === "right";
    const sizeClass = isHorizontal
      ? (
          {
            sm: "max-w-sm",
            md: "max-w-md",
            lg: "max-w-lg",
            full: "max-w-full",
          } as const
        )[size]
      : (
          {
            sm: "max-h-[24rem]",
            md: "max-h-[28rem]",
            lg: "max-h-[32rem]",
            full: "max-h-full",
          } as const
        )[size];

    return (
      <DialogPrimitive.Portal>
        {overlay && (
          <DrawerOverlay
            {...overlayProps}
            className={cn(
              variant === "modal" && "bg-background-overlay-heavy",
              variant === "page" && PAGE_MOTION_CLASSES,
              overlayProps?.className,
            )}
          />
        )}
        <DialogPrimitive.Content
          ref={ref}
          style={{
            zIndex: "var(--fanvue-ui-portal-z-index, 50)",
            ...style,
          }}
          className={cn(
            "fixed flex flex-col bg-surface-secondary outline-none backdrop-blur-lg",
            // `shadow-lg` is scoped to `panel` rather than sitting in the base classes.
            // tailwind-merge does not recognise `shadow-blur-menu` as a box-shadow
            // utility, so it never deduped the two and `shadow-lg` won on stylesheet
            // order — meaning the sheet and menu surfaces silently rendered `shadow-lg`
            // instead of the menu shadow their tokens name.
            (variant === "panel" || variant === "page") && "shadow-lg",
            "data-[state=closed]:animate-out data-[state=open]:animate-in",
            "data-[state=closed]:duration-150 data-[state=closed]:ease-in",
            "data-[state=open]:duration-200 data-[state=open]:ease-out",
            SLIDE_CLASSES[position],
            sizeClass,
            variant === "sheet" && SHEET_CLASSES,
            variant === "menu" && MENU_CLASSES,
            variant === "modal" &&
              cn(
                MODAL_CLASSES,
                MODAL_POSITION_CLASSES[position],
                size === "full" && MODAL_FULL_HEIGHT_CLASSES[position],
              ),
            variant === "page" && cn(PAGE_CLASSES, PAGE_MOTION_CLASSES),
            className,
          )}
          {...contentProps}
        >
          <DialogPrimitive.Close ref={closeRef} hidden tabIndex={-1} aria-hidden="true" />
          <DrawerVariantContext.Provider value={variant}>
            {withMorphPanel(step, children)}
          </DrawerVariantContext.Provider>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    );
  },
);
DrawerContent.displayName = "DrawerContent";

/** Props for the {@link DrawerHeader} component. */
export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to show a built-in close (X) button. @default true */
  showClose?: boolean;
  /** Accessible label for the close button. @default "Close drawer" */
  closeLabel?: string;
  /** Show a back arrow button before the title. Defaults to `true` when `onBack` is provided. */
  showBack?: boolean;
  /** Called when the back button is clicked. */
  onBack?: () => void;
  /** Accessible label for the back button. @default "Go back" */
  backLabel?: string;
}

/**
 * A semantic header area for the drawer, typically containing a title and description.
 * Renders a built-in close button by default, and a back arrow before the title when
 * given `onBack`, for a deeper view of a multi-step drawer. In a drawer with a `step`, it
 * holds still while the body moves between views (see {@link MorphPanel}). Inside a
 * `"modal"` drawer it carries no padding of its own, since the panel pads its content.
 */
export const DrawerHeader = React.forwardRef<HTMLDivElement, DrawerHeaderProps>(
  (
    {
      className,
      showClose = true,
      closeLabel = "Close drawer",
      showBack,
      onBack,
      backLabel = "Go back",
      children,
      ...props
    },
    ref,
  ) => {
    const variant = React.useContext(DrawerVariantContext);
    const shouldShowBack = showBack ?? !!onBack;
    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-2", variant !== "modal" && "p-4", className)}
        data-morph-static=""
        {...props}
      >
        {shouldShowBack && (
          <IconButton
            icon={<ArrowLeftIcon />}
            aria-label={backLabel}
            variant="secondary"
            size="32"
            onClick={onBack}
            disabled={!onBack}
            className="shrink-0"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">{children}</div>
        {showClose && (
          <DialogPrimitive.Close asChild>
            <IconButton
              icon={<CloseIcon />}
              aria-label={closeLabel}
              variant="secondary"
              size="32"
              className="shrink-0"
            />
          </DialogPrimitive.Close>
        )}
      </div>
    );
  },
);
DrawerHeader.displayName = "DrawerHeader";

/** Props for the {@link DrawerFooter} component. */
export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * A semantic footer area for the drawer, typically containing action buttons.
 * Inside a `"modal"` drawer it carries no padding of its own, since the panel pads
 * its content.
 */
export const DrawerFooter = React.forwardRef<HTMLDivElement, DrawerFooterProps>(
  ({ className, ...props }, ref) => {
    const variant = React.useContext(DrawerVariantContext);
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-2", variant !== "modal" && "p-4", className)}
        {...props}
      />
    );
  },
);
DrawerFooter.displayName = "DrawerFooter";

/** Props for the {@link DrawerTitle} component. */
export interface DrawerTitleProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> {}

/** An accessible title for the drawer. Required for screen readers. */
export const DrawerTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  DrawerTitleProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("typography-body-default-16px-semibold truncate text-content-primary", className)}
    {...props}
  />
));
DrawerTitle.displayName = "DrawerTitle";

/** Props for the {@link DrawerDescription} component. */
export interface DrawerDescriptionProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> {}

/** An accessible description for the drawer, providing supplementary context. */
export const DrawerDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  DrawerDescriptionProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("typography-body-small-14px-regular text-content-secondary", className)}
    {...props}
  />
));
DrawerDescription.displayName = "DrawerDescription";
