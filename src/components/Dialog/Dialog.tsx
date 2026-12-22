import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";
import { cn } from "../../utils/cn";
import { useDragToDismiss } from "../../utils/useDragToDismiss";
import { useSuppressClickAfterDrag } from "../../utils/useSuppressClickAfterDrag";
import { IconButton } from "../IconButton/IconButton";
import { ArrowLeftIcon } from "../Icons/ArrowLeftIcon";
import { CloseIcon } from "../Icons/CloseIcon";
import { withMorphPanel } from "../MorphPanel/MorphPanel";
import { DialogAsideLayout } from "./DialogAsideLayout";
import { DialogGraphicHeaderLayout } from "./DialogGraphicHeaderLayout";
import { CHROME } from "./dialogChrome";

/** Props for the {@link Dialog} root component. */
export interface DialogProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root> {
  /** Controlled open state. When provided, you must also supply `onOpenChange`. */
  open?: boolean;
  /** Called when the open state changes. Required when `open` is controlled. */
  onOpenChange?: (open: boolean) => void;
  /** The open state of the dialog when it is initially rendered (uncontrolled). */
  defaultOpen?: boolean;
}

/** Root component that manages open/close state for a dialog. */
export const Dialog = DialogPrimitive.Root;

/** Props for the {@link DialogTrigger} component. */
export type DialogTriggerProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>;

/**
 * The element that opens the dialog when clicked.
 *
 * On touch / pen, a press-and-release that crosses a small movement threshold
 * is treated as a drag and the resulting synthetic click is suppressed —
 * defends against Android Chrome opening the dialog on a scroll-drag-end.
 */
export const DialogTrigger = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Trigger>,
  DialogTriggerProps
>((props, ref) => <DialogPrimitive.Trigger ref={ref} {...useSuppressClickAfterDrag(props)} />);
DialogTrigger.displayName = "DialogTrigger";

/** Convenience alias for Radix `Dialog.Close`. Closes the dialog when clicked. */
export const DialogClose = DialogPrimitive.Close;

/** Props for the {@link DialogClose} component. */
export type DialogCloseProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>;

/** Strength of the {@link DialogOverlay} backdrop. */
export type DialogOverlayVariant = "default" | "heavy";

export interface DialogOverlayProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> {
  /**
   * - `"default"` — the standard dim
   * - `"heavy"` — a darker dim that also blurs the page, for focused flows such as
   *   a composer, where the page behind should recede
   *
   * @default "default"
   */
  variant?: DialogOverlayVariant;
}

/**
 * Semi-transparent backdrop rendered behind the dialog content.
 * Rendered by {@link DialogContent}; portaled to `document.body` when {@link DialogContent} `portal` is true.
 */
export const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  DialogOverlayProps
>(({ className, style, variant = "default", ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    data-variant={variant}
    className={cn(
      "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 fixed inset-0 data-[state=closed]:animate-out data-[state=open]:animate-in",
      variant === "heavy"
        ? "bg-background-overlay-heavy backdrop-blur-[20px]"
        : "bg-background-overlay-default",
      className,
    )}
    style={{ zIndex: "var(--fanvue-ui-portal-z-index, 50)", ...style }}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

/** Size preset of {@link DialogContent}. */
export type DialogContentSize = "xs" | "sm" | "md" | "lg" | "full";

/** How a {@link DialogContent} presents below the `sm` breakpoint; see {@link DialogContentProps.mobilePresentation}. */
export type DialogMobilePresentation = "sheet" | "card" | "fullscreen";

/** Edge treatment of a {@link DialogContent} card; see {@link DialogContentProps.accent}. */
export type DialogContentAccent = "default" | "ai";

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /**
   * Size preset for the dialog.
   * - `"xs"` — 343px max-width (compact illustrated confirmations)
   * - `"sm"` — 400px max-width (confirmations, simple forms)
   * - `"md"` — 440px max-width (default, standard dialogs)
   * - `"lg"` — 600px max-width (complex content, tables)
   * - `"full"` — edge to edge with no border, radius, padding or pull handle, on the
   *   theme's `bg-background-primary` surface, for media viewers. A viewer that wants a
   *   black stage passes its own surface through `className`. Its height follows
   *   `--visual-viewport-h` when the page sets it (to track the on-screen keyboard)
   *   and falls back to `100dvh`.
   *
   * @default "md"
   */
  size?: DialogContentSize;
  /** When true, renders overlay automatically. @default true */
  overlay?: boolean;
  /**
   * When true, teleports overlay and panel to `document.body`.
   * When false, renders inline in the React tree (useful inside theme providers or scoped containers).
   * @default true
   */
  portal?: boolean;
  /** Show the v2 mobile sheet pull handle. Only rendered when `mobilePresentation` is `"sheet"`. @default true */
  showMobileHandle?: boolean;
  /**
   * How the dialog presents below the `sm` breakpoint.
   * - `"sheet"` — bottom sheet pinned to the viewport bottom edge (default)
   * - `"card"` — floating card per the v2-modal spec: 8px from the sides and the bottom
   *   (plus the safe-area inset), 16px padding, 32px radius on all corners, no pull handle
   * - `"fullscreen"` — a page over the screen, for flows that need the whole phone, such
   *   as the post composer: it fills the visual viewport like `size="full"`, on
   *   Background Primary with no border, radius or pull handle, padded 16px at the top
   *   and sides and 24px at the bottom, plus the safe-area insets. From `sm` up it is
   *   the card at `size`
   *
   * @default "sheet"
   */
  mobilePresentation?: DialogMobilePresentation;
  /** Props forwarded to the default {@link DialogOverlay} when `overlay` is `true`. */
  overlayProps?: DialogOverlayProps;
  /**
   * Companion panel hung 40px off the right edge of the dialog card, top-aligned with
   * it, while the card itself stays centred on the screen — for context that belongs
   * to the flow but not to the form, such as the list of items being created. It is a
   * 370px Surface Primary card with a Border Primary edge. It sits inside the dialog,
   * so it shares its focus trap and clicking it does not dismiss the dialog. It shows
   * from 1360px wide (1440px for `size="lg"`), the narrowest screens with room for it
   * beside a centred card; below that give its content another entry point. Ignored
   * when `size` is `"full"`. When set, `className` styles the card rather than the
   * outer frame.
   */
  aside?: React.ReactNode;
  /** Accessible name of the `aside` landmark, such as the title of the list it holds. */
  asideLabel?: string;
  /**
   * Entry point to the aside's content where the aside does not fit (below 1360px,
   * 1440px for `size="lg"`), such as a bar that opens the same list in a sheet. Pass a
   * single element that puts `className` and `data-slot` on its DOM node, such as a
   * button or a component that spreads its props, not a Fragment: it renders at the end
   * of the card and is hidden wherever the aside shows. On a
   * `mobilePresentation="fullscreen"` dialog below `sm` it docks to the bottom edge as
   * the v2 bar (Surface Primary with a Border Primary edge, 24px top corners, 16px
   * padding and 24px plus the safe-area inset at the bottom), and the dialog drops its
   * own bottom padding. The bar sets its own size, corners, border, surface, shadow,
   * padding and outer margins there, so the element can keep its card styling
   * unprefixed. Ignored without `aside`.
   */
  asideFallback?: React.ReactElement;
  /**
   * Edge treatment of the card.
   * - `"default"` — the neutral modal stroke
   * - `"ai"` — the v2 Create Post card: Surface Primary, no shadow, and a 0.5px stroke
   *   turning from grey to brand green, for flows driven by an AI feature
   *
   * Ignored when `size` is `"full"`.
   *
   * @default "default"
   */
  accent?: DialogContentAccent;
  /**
   * Which view of a multi-step dialog is showing, in navigation order: a higher step is deeper.
   * When set, the children sit in a {@link MorphPanel}, so changing it morphs the dialog to the new
   * view's height and slides the view in from the right going deeper or from the left going back.
   * Children keep their state across steps, and focus moves to the new view's heading. Leave it
   * unset for a dialog with one view.
   *
   * Keep it a number for as long as the dialog is open: switching between a number and `undefined`
   * adds or removes the panel and remounts the children. Reset it after the close animation rather
   * than in `onOpenChange(false)`, or the dialog plays a step transition as it closes.
   */
  step?: number;
}

const SIZE_CLASSES: Record<Exclude<DialogContentSize, "full">, string> = {
  xs: "sm:max-w-85.75",
  sm: "sm:max-w-[400px]",
  md: "sm:max-w-[440px]",
  lg: "sm:max-w-[600px]",
};

const FULL_CLASSES =
  "inset-x-0 top-[var(--visual-viewport-top,0px)] h-[var(--visual-viewport-h,100dvh)] w-screen bg-background-primary";

const MOBILE_PRESENTATION_CLASSES: Record<DialogMobilePresentation, string> = {
  // Bottom sheet pinned to the viewport bottom edge
  sheet: cn(
    "dialog-max-h-dynamic inset-x-0 bottom-0 w-full rounded-t-xl p-4 pt-3",
    "pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
    "data-[state=open]:slide-in-from-bottom-full",
    "data-[state=closed]:slide-out-to-bottom-full",
    "sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=open]:zoom-in-95",
    "sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=closed]:zoom-out-95",
  ),
  card: cn(
    "dialog-max-h-dynamic inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px))] rounded-xl p-4",
    "data-[state=open]:slide-in-from-bottom-4 data-[state=open]:zoom-in-95",
    "data-[state=closed]:slide-out-to-bottom-4 data-[state=closed]:zoom-out-95",
    "sm:inset-x-auto sm:bottom-auto",
    "sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=closed]:slide-out-to-bottom-0",
  ),
  fullscreen: cn(
    FULL_CLASSES,
    "px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]",
    "sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95 sm:h-auto",
  ),
};

function getFrameChrome(
  chrome: (typeof CHROME)[DialogContentAccent],
  mobilePresentation: DialogMobilePresentation,
  hasAside: boolean,
) {
  if (mobilePresentation === "fullscreen") {
    return hasAside ? undefined : chrome.sm;
  }
  return hasAside ? chrome.maxSm : chrome.all;
}

/**
 * The dialog panel. Includes the overlay by default and portals to `document.body` by default.
 *
 * Set `portal={false}` to keep overlay and content in the DOM subtree of the parent `Dialog`.
 * `fixed` positioning still applies; ancestors with `transform` or `overflow` may affect layout.
 *
 * On mobile viewports (<640px), the dialog slides up from the bottom as a sheet
 * with top-only border radius by default; pass `mobilePresentation="card"` to
 * render a floating card anchored near the bottom instead (used for small confirmation dialogs).
 * On larger viewports it renders centered with full border radius.
 * `size="full"` skips both and fills the viewport with no chrome.
 * Give a multi-step dialog a `step` to animate between its views (see {@link MorphPanel}).
 * The panel carries its size as `data-size`, for styling its children.
 *
 * It animates in and out. While the closing animation plays the panel stays
 * mounted but ignores pointer input, so a second click can't act on it.
 *
 * @example
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogContent>
 *     <DialogHeader>
 *       <DialogTitle>Title</DialogTitle>
 *     </DialogHeader>
 *     <DialogBody>Content here</DialogBody>
 *     <DialogFooter>
 *       <DialogClose asChild>
 *         <Button variant="secondary">Cancel</Button>
 *       </DialogClose>
 *       <Button>Accept</Button>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 * ```
 */
export const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    {
      className,
      children,
      size = "md",
      overlay = true,
      portal = true,
      showMobileHandle = true,
      mobilePresentation = "sheet",
      overlayProps,
      aside,
      asideLabel,
      asideFallback,
      accent = "default",
      step,
      style,
      onOpenAutoFocus,
      ...props
    },
    ref,
  ) => {
    const closeRef = React.useRef<HTMLButtonElement>(null);
    const isFull = size === "full";
    const hasAside = !!aside && !isFull;
    const isDocked = hasAside && !!asideFallback && mobilePresentation === "fullscreen";
    const chrome = CHROME[accent];
    const contentProps = useDragToDismiss(
      {
        enabled: !isFull && mobilePresentation === "sheet",
        media: "(max-width: 639.98px)",
        onDismiss: () => closeRef.current?.click(),
      },
      props,
    );
    const content = (
      <DialogPrimitive.Content
        ref={ref}
        style={{ zIndex: "var(--fanvue-ui-portal-z-index, 50)", ...style }}
        onOpenAutoFocus={(e) => {
          if (onOpenAutoFocus) {
            onOpenAutoFocus(e);
            return;
          }
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        data-size={size}
        className={cn(
          "group/dialog fixed flex flex-col overflow-hidden focus:outline-none",
          "data-[state=open]:fade-in-0 data-[state=open]:animate-in",
          "data-[state=closed]:fade-out-0 data-[state=closed]:animate-out",
          "data-[state=closed]:pointer-events-none!",
          "duration-200",
          isFull
            ? FULL_CLASSES
            : cn(
                getFrameChrome(chrome, mobilePresentation, hasAside),
                MOBILE_PRESENTATION_CLASSES[mobilePresentation],
                isDocked && "pb-0",
                "sm:dialog-max-h-dynamic sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2",
                hasAside
                  ? "sm:w-max sm:max-w-[calc(100vw-2rem)] sm:overflow-visible sm:rounded-lg sm:p-0"
                  : cn("sm:w-full sm:rounded-lg sm:p-6", SIZE_CLASSES[size]),
              ),
          !hasAside && className,
        )}
        {...contentProps}
      >
        <DialogPrimitive.Close ref={closeRef} hidden tabIndex={-1} aria-hidden="true" />
        {!isFull && showMobileHandle && mobilePresentation === "sheet" && (
          <div
            aria-hidden="true"
            data-slot="dialog-handle"
            className="mb-3 h-1 w-8 shrink-0 self-center rounded-full bg-icons-tertiary sm:hidden"
          />
        )}
        {hasAside ? (
          <DialogAsideLayout
            aside={aside}
            asideLabel={asideLabel}
            wide={size === "lg"}
            fallback={asideFallback}
            docked={isDocked}
            step={step}
            cardClassName={cn(chrome.sm, SIZE_CLASSES[size], className)}
          >
            {children}
          </DialogAsideLayout>
        ) : (
          withMorphPanel(step, children)
        )}
      </DialogPrimitive.Content>
    );
    const overlayElement = overlay ? <DialogOverlay {...overlayProps} /> : null;

    if (!portal) {
      return (
        <>
          {overlayElement}
          {content}
        </>
      );
    }
    return (
      <DialogPrimitive.Portal>
        {overlayElement}
        {content}
      </DialogPrimitive.Portal>
    );
  },
);
DialogContent.displayName = "DialogContent";

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the close (X) button in the header. @default true */
  showClose?: boolean;
  /** Show a back arrow button on the left side. Defaults to `true` when `onBack` is provided. */
  showBack?: boolean;
  /** Called when the back button is clicked. */
  onBack?: () => void;
  /** Accessible label for the back button. @default "Go back" */
  backLabel?: string;
  /** Accessible label for the close button. @default "Close" */
  closeLabel?: string;
  /**
   * Controls placed before the close button, 16px from it — for a secondary action
   * that belongs to the whole dialog, such as handing the flow to an AI agent.
   */
  actions?: React.ReactNode;
  /**
   * Description rendered full width below the title, under the back and close buttons.
   * Use it instead of a `DialogDescription` child, not with one: a dialog takes one
   * description. It wraps inside the header element, so `className`, `ref` and other
   * props cover it too. With `graphic`, it renders centred below the title instead.
   */
  description?: React.ReactNode;
  /**
   * Illustration shown centred in an 80px slot above the title. When set, the header
   * centres the title and description, and the back and close buttons sit in a row
   * above the illustration. Use it for dialogs led by an illustration; leave it unset
   * when the body is the visual, such as a list or a QR code. Hide a decorative graphic
   * from screen readers (`aria-hidden` or `alt=""`); give a meaningful one a name.
   * In a dialog with a `step`, a header with a graphic moves with the body between steps
   * rather than holding still.
   */
  graphic?: React.ReactNode;
}

/**
 * Header bar for the dialog. Renders the title with an optional back arrow
 * and close button. In a dialog with a `step`, it holds still while the body
 * moves between steps (see {@link MorphPanel}).
 *
 * @example
 * ```tsx
 * <DialogHeader>
 *   <DialogTitle>Settings</DialogTitle>
 * </DialogHeader>
 *
 * <DialogHeader showBack onBack={() => setStep(0)}>
 *   <DialogTitle>Step 2</DialogTitle>
 * </DialogHeader>
 *
 * <DialogHeader description="You can add them again anytime.">
 *   <DialogTitle>Remove a friend</DialogTitle>
 * </DialogHeader>
 *
 * <DialogHeader graphic={<img src={shield} alt="" />}>
 *   <DialogTitle>Add a passkey</DialogTitle>
 *   <DialogDescription>Log in with your face or fingerprint.</DialogDescription>
 * </DialogHeader>
 * ```
 */
export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  (
    {
      className,
      children,
      showClose = true,
      showBack,
      onBack,
      backLabel = "Go back",
      closeLabel = "Close",
      actions,
      description,
      graphic,
      ...props
    },
    ref,
  ) => {
    const shouldShowBack = showBack ?? !!onBack;
    const hasChildDescription =
      description != null &&
      React.Children.toArray(children).some(
        (child) => React.isValidElement(child) && child.type === DialogDescription,
      );
    React.useEffect(() => {
      if (process.env.NODE_ENV !== "production" && hasChildDescription) {
        console.warn(
          "DialogHeader: pass the description as the `description` prop or as a `DialogDescription` child, not both. Two descriptions share one id, so screen readers announce only one.",
        );
      }
    }, [hasChildDescription]);
    const backButton = shouldShowBack && (
      <IconButton
        variant="secondary"
        size="32"
        icon={<ArrowLeftIcon size={16} />}
        onClick={onBack}
        disabled={!onBack}
        aria-label={backLabel}
      />
    );
    const closeButton = showClose && (
      <DialogPrimitive.Close asChild>
        <IconButton
          variant="secondary"
          size="32"
          icon={<CloseIcon size={16} />}
          aria-label={closeLabel}
        />
      </DialogPrimitive.Close>
    );

    const actionsSlot = actions ? (
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    ) : null;

    if (graphic) {
      return (
        <DialogGraphicHeaderLayout
          ref={ref}
          graphic={graphic}
          backButton={backButton}
          actionsSlot={actionsSlot}
          closeButton={closeButton}
          descriptionNode={description && <DialogDescription>{description}</DialogDescription>}
          className={className}
          {...props}
        >
          {children}
        </DialogGraphicHeaderLayout>
      );
    }

    return (
      <div
        ref={ref}
        // items-start (not items-center) so the back/close buttons align to the
        // title's first line; otherwise they float to the vertical center of a
        // multi-line title + description column.
        className={cn(
          "flex shrink-0 items-start justify-end gap-4",
          description && "flex-wrap gap-y-2",
          className,
        )}
        data-morph-static=""
        {...props}
      >
        {backButton}
        <div className={cn("flex min-w-0 flex-1 flex-col gap-1.5", description && "py-1")}>
          {children}
        </div>
        {actionsSlot}
        {closeButton}
        {description && <DialogDescription className="basis-full">{description}</DialogDescription>}
      </div>
    );
  },
);
DialogHeader.displayName = "DialogHeader";

/** Props for the {@link DialogTitle} component. */
export type DialogTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>;

/**
 * Accessible title for the dialog. Must be rendered inside {@link DialogHeader}
 * or directly within {@link DialogContent}.
 */
export const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  DialogTitleProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("typography-header-heading-xs text-content-primary", className)}
    {...props}
  />
));
DialogTitle.displayName = "DialogTitle";

/** Props for the {@link DialogDescription} component. */
export type DialogDescriptionProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Description
>;

/** Accessible description for the dialog. Rendered as secondary text. */
export const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  DialogDescriptionProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("typography-body-default-16px-regular text-content-secondary", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";

export interface DialogBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

const INLINE_PADDING = /^!?(p|px|pl|pr|ps|pe)-/;

function utilityOf(token: string) {
  let depth = 0;
  let start = 0;
  for (let i = 0; i < token.length; i++) {
    const char = token[i];
    if (char === "[" || char === "(") depth++;
    else if (char === "]" || char === ")") depth--;
    else if (char === ":" && depth === 0) start = i + 1;
  }
  return token.slice(start);
}

function setsInlinePadding(className?: string) {
  return (className ?? "").split(/\s+/).some((token) => INLINE_PADDING.test(utilityOf(token)));
}

/**
 * Scrollable content area (slot) between the header and footer.
 * Grows to fill available space and scrolls when content overflows.
 * Unless `className` sets horizontal padding, its clip edge sits 4px outside the content so rings on edge controls show.
 */
export const DialogBody = React.forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex-1 overflow-y-auto py-4",
        !setsInlinePadding(className) &&
          "-mx-1 px-1 group-data-[size=full]/dialog:mx-0 group-data-[size=full]/dialog:px-0",
        className,
      )}
      {...props}
    />
  ),
);
DialogBody.displayName = "DialogBody";

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Footer bar for the dialog. Typically contains action buttons.
 * Children are laid out in a horizontal row with equal flex-basis.
 */
export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex shrink-0 items-center gap-2", "[&>*]:min-w-0 [&>*]:flex-1", className)}
      {...props}
    />
  ),
);
DialogFooter.displayName = "DialogFooter";
