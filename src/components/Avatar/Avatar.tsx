import * as AvatarPrimitive from "@radix-ui/react-avatar";
import * as React from "react";
import { cn } from "../../utils/cn";

/** Allowed pixel sizes for the avatar. */
export type AvatarSize = 16 | 24 | 32 | 40 | 48 | 64 | 88 | 148;

/** Outline of the avatar. */
export type AvatarShape = "circle" | "square";

const AvatarContext = React.createContext<{ size: AvatarSize; NSFWShow: boolean }>({
  size: 40,
  NSFWShow: false,
});

const STATUS_POSITIONS: Record<
  AvatarSize,
  { top: number; right: number; indicatorSize: string; borderSize: string }
> = {
  16: { top: -2, right: -2, indicatorSize: "size-2", borderSize: "border" },
  24: { top: 0, right: 0, indicatorSize: "size-2", borderSize: "border" },
  32: { top: 0, right: 0, indicatorSize: "size-2", borderSize: "border" },
  40: { top: 2, right: 2, indicatorSize: "size-2", borderSize: "border" },
  48: { top: 5, right: 2, indicatorSize: "size-2", borderSize: "border" },
  64: { top: 5, right: 1, indicatorSize: "size-3", borderSize: "border" },
  88: { top: 8, right: 6, indicatorSize: "size-3", borderSize: "border" },
  148: { top: 15, right: 15, indicatorSize: "size-3", borderSize: "border" },
};

const CIRCLE_RING_MASK: React.CSSProperties = {
  WebkitMask: "radial-gradient(circle closest-side, transparent 96%, black 96%)",
  mask: "radial-gradient(circle closest-side, transparent 96%, black 96%)",
};

const SQUARE_RING_MASK: React.CSSProperties = {
  padding: "2%",
  WebkitMask: "linear-gradient(black 0 0) content-box, linear-gradient(black 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(black 0 0) content-box exclude, linear-gradient(black 0 0)",
};

/** Shared avatar styling props. */
interface AvatarStyleProps {
  /** Pixel size of the avatar. @default 40 */
  size?: AvatarSize;
  /**
   * Outline of the avatar. `square` rounds the corners to `--radius-xs` (8px), for
   * rows where avatars sit beside square app or media tiles. The platinum ring
   * follows the same radius and the online indicator sits on the top-right corner.
   * At size 16 the 8px radius is half the avatar, so `square` looks like `circle`.
   *
   * @default "circle"
   */
  shape?: AvatarShape;
  /** Whether to show the online-status indicator dot. On `square` avatars it sits on the top-right corner. @default false */
  onlineIndicator?: boolean;
  /** Whether to show the platinum gradient border ring. It follows the avatar `shape`. @default false */
  platinumShow?: boolean;
  /** Whether to apply the NSFW blur filter over the image. @default false */
  NSFWShow?: boolean;
}

/** Props for the low-level {@link AvatarRoot} compound component. */
export interface AvatarRootProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    AvatarStyleProps {}

/**
 * Low-level avatar root for custom compositions. Provides size context to
 * child `AvatarImage` and `AvatarFallback` components.
 *
 * Prefer the higher-level {@link Avatar} component for most use cases.
 */
const AvatarRoot = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  AvatarRootProps
>(
  (
    {
      className,
      size = 40,
      shape = "circle",
      onlineIndicator = false,
      platinumShow = false,
      NSFWShow = false,
      children,
      ...props
    },
    ref,
  ) => {
    const statusPosition = STATUS_POSITIONS[size];

    return (
      <AvatarContext.Provider value={{ size, NSFWShow }}>
        <span className="relative inline-flex">
          <AvatarPrimitive.Root
            ref={ref}
            data-testid="avatar"
            className={cn(
              "relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-background-avatar",
              shape === "square" ? "rounded-xs" : "rounded-full",
              size === 16 && "size-4 text-2xs",
              size === 24 && "size-6 text-xs",
              size === 32 && "size-8 text-xs",
              size === 40 && "size-10 text-sm",
              size === 48 && "size-12 text-base",
              size === 64 && "size-16 text-xl",
              size === 88 && "size-22 text-2xl",
              size === 148 && "size-37 text-4xl",
              className,
            )}
            {...props}
          >
            {children}
          </AvatarPrimitive.Root>
          {platinumShow && (
            <span
              className={cn(
                "pointer-events-none absolute inset-0",
                shape === "square" ? "rounded-xs" : "rounded-full",
              )}
              style={{
                background: `linear-gradient(143deg, #504F54 0%, #B1B1B1 20.3154%, #13181C 37.3727%, #C6C6C8 58.8154%, #FFFFFF 69.3154%, #0C0F14 81.3154%, #696A6E 100%)`,
                ...(shape === "square" ? SQUARE_RING_MASK : CIRCLE_RING_MASK),
              }}
              aria-hidden="true"
            />
          )}
          {onlineIndicator && (
            <span
              className={cn(
                "absolute rounded-full border-surface-primary bg-brand-primary-default",
                statusPosition.borderSize,
                statusPosition.indicatorSize,
                shape === "square" && "-top-0.5 -right-0.5",
              )}
              style={
                shape === "square"
                  ? undefined
                  : { top: `${statusPosition.top}px`, right: `${statusPosition.right}px` }
              }
              aria-hidden="true"
            />
          )}
        </span>
      </AvatarContext.Provider>
    );
  },
);

AvatarRoot.displayName = "AvatarRoot";

/** Props for the {@link AvatarImage} compound component. */
export interface AvatarImageProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image> {}

/** Renders the avatar image. Automatically applies the NSFW blur when enabled on the parent `AvatarRoot`. */
const AvatarImage = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Image>,
  AvatarImageProps
>(({ className, ...props }, ref) => {
  const { NSFWShow } = React.useContext(AvatarContext);
  return (
    <AvatarPrimitive.Image
      ref={ref}
      className={cn("size-full object-cover", NSFWShow && "blur-md", className)}
      {...props}
    />
  );
});

AvatarImage.displayName = "AvatarImage";

/** Props for the {@link AvatarFallback} compound component. */
export interface AvatarFallbackProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {}

/** Renders fallback content (e.g. initials or an icon) when the avatar image has not loaded. */
const AvatarFallback = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(({ className, children, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "flex size-full items-center justify-center font-semibold text-content-primary uppercase leading-none",
      className,
    )}
    delayMs={0}
    {...props}
  >
    {children}
  </AvatarPrimitive.Fallback>
));

AvatarFallback.displayName = "AvatarFallback";

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    AvatarStyleProps {
  /** URL of the avatar image. */
  src?: string;
  /** Alt text for the avatar image. @default "Avatar" */
  alt?: string;
  /** Fallback content rendered when the image has not loaded (e.g. initials or an icon). */
  fallback?: React.ReactNode;
}

/**
 * Displays a user avatar with optional online indicator, platinum border, and
 * NSFW blur. Pass `src` and `fallback` for the simple API, or compose your own
 * layout with `AvatarRoot`, `AvatarImage`, and `AvatarFallback` as children.
 *
 * @example
 * ```tsx
 * <Avatar src="/photo.jpg" alt="Jane Doe" fallback="JD" size={48} />
 * ```
 */
export const Avatar = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(
  (
    {
      className,
      size = 40,
      shape = "circle",
      src,
      alt,
      fallback,
      onlineIndicator = false,
      platinumShow = false,
      NSFWShow = false,
      children,
      ...props
    },
    ref,
  ) => {
    const rootProps = {
      ref,
      size,
      shape,
      onlineIndicator,
      platinumShow,
      NSFWShow,
      className,
      ...props,
    };

    if (children) {
      return <AvatarRoot {...rootProps}>{children}</AvatarRoot>;
    }

    return (
      <AvatarRoot {...rootProps}>
        {src && <AvatarImage src={src} alt={alt ?? "Avatar"} />}
        <AvatarFallback>{fallback}</AvatarFallback>
      </AvatarRoot>
    );
  },
);

Avatar.displayName = "Avatar";

export { AvatarRoot, AvatarImage, AvatarFallback };
