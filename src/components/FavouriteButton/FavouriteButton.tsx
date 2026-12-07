import * as React from "react";
import { cn } from "../../utils/cn";
import { IconButton, type IconButtonProps } from "../IconButton/IconButton";
import { StarIcon } from "../Icons/StarIcon";
import { StarSlashIcon } from "../Icons/StarSlashIcon";

/** Size of the favourite button in pixels. */
export type FavouriteButtonSize = "32" | "40";

/** Props for the {@link FavouriteButton} component. */
export interface FavouriteButtonProps
  extends Omit<IconButtonProps, "icon" | "variant" | "size" | "aria-pressed"> {
  /**
   * Whether the item is currently a favourite. Drives the icon and `aria-pressed`.
   * The button is controlled: it never flips this itself, so update it from `onClick`.
   */
  favourited: boolean;
  /** Button size. @default "32" */
  size?: FavouriteButtonSize;
}

// Only an enabled button previews the change, and only on its own hover: a named group
// keeps a hovered parent row from triggering it.
const ON_HOVER = "hidden [@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:block";
const OFF_HOVER = "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:hidden";

/**
 * A star toggle that favourites an item, built on the tertiary {@link IconButton}.
 * An outline star fills when favourited. On devices that hover, the icon
 * previews the change: a filled star before favouriting, a filled crossed-out
 * star before unfavouriting. Give it an `aria-label` that names the item and stays
 * the same in both states; `aria-pressed` tells assistive tech whether it is on.
 *
 * @example
 * ```tsx
 * <FavouriteButton
 *   favourited={isFavourite}
 *   aria-label="Favourite"
 *   onClick={toggle}
 * />
 * ```
 */
export const FavouriteButton = React.forwardRef<HTMLButtonElement, FavouriteButtonProps>(
  ({ favourited, size = "32", className, onClick, onPointerLeave, ...props }, ref) => {
    // After a pointer click the state has flipped under the pointer, so the preview would
    // show undoing it. Hold the new state until the pointer leaves.
    const [previewHeld, setPreviewHeld] = React.useState(false);
    const onHover = previewHeld ? "hidden" : ON_HOVER;
    const offHover = previewHeld ? undefined : OFF_HOVER;

    return (
      <IconButton
        ref={ref}
        variant="tertiary"
        size={size}
        aria-pressed={favourited}
        className={cn("group/favourite", className)}
        onClick={(event) => {
          // `detail` is 0 for a keyboard click, which leaves no pointer over the button.
          if (event.detail > 0) {
            setPreviewHeld(true);
          }
          onClick?.(event);
        }}
        onPointerLeave={(event) => {
          setPreviewHeld(false);
          onPointerLeave?.(event);
        }}
        icon={
          favourited ? (
            <>
              <StarIcon filled className={offHover} />
              <StarSlashIcon filled className={onHover} />
            </>
          ) : (
            <>
              <StarIcon className={offHover} />
              <StarIcon filled className={onHover} />
            </>
          )
        }
        {...props}
      />
    );
  },
);

FavouriteButton.displayName = "FavouriteButton";
