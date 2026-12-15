import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as React from "react";
import { cn } from "../../utils/cn";
import { TickCircleIcon } from "../Icons/TickCircleIcon";
import { TickCircleOffIcon } from "../Icons/TickCircleOffIcon";

/** Layout of the tile: a square image with a check, a 48px round swatch, or an 80x100 photo, the last two captioned. */
export type ImageChoiceTileShape = "square" | "swatch" | "photo";

export interface ImageChoiceTileProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    "asChild" | "children" | "aria-label"
  > {
  /** Image filling the tile, usually an `<img alt="">`, cropped to cover. On `swatch` and `photo` tiles an `<svg>` icon, such as for an "Any" option, is centred at its own size instead. */
  image: React.ReactNode;
  /** Name of the choice. Read by screen readers, and shown as the caption on `swatch` and `photo` tiles, truncated to the tile width. */
  label: string;
  /** Layout of the tile. @default "square" */
  shape?: ImageChoiceTileShape;
}

const RING =
  "pointer-events-none absolute inset-0 rounded-[inherit] group-focus-visible:shadow-focus-ring group-data-[state=checked]:group-not-focus-visible:shadow-[inset_0_0_0_2px_var(--color-border-selected)] forced-colors:border forced-colors:group-data-[state=checked]:border-3";

const CAPTIONED_SHAPES = {
  swatch: {
    tile: "w-12",
    media: "size-12 rounded-full bg-buttons-secondary-default",
    caption: "typography-tag-16px",
  },
  photo: {
    tile: "w-20",
    media: "h-25 w-20 rounded-sm bg-border-primary",
    caption: "typography-tag-20px",
  },
} as const;

/**
 * An image option for picking one image from a set. `square` tiles carry a check and fill a
 * grid cell; `swatch` and `photo` tiles show their label as a caption. It is a radio, so
 * place tiles inside a {@link RadioGroup}, which gives single selection, arrow-key focus and
 * `radiogroup` semantics. Give the group an `aria-label`.
 *
 * @example
 * ```tsx
 * <RadioGroup aria-label="Looks" className="grid grid-cols-2 gap-2" value={look} onValueChange={setLook}>
 *   <ImageChoiceTile value="look-1" label="Look 1" image={<img src="/look-1.jpg" alt="" />} />
 *   <ImageChoiceTile value="look-2" label="Look 2" image={<img src="/look-2.jpg" alt="" />} />
 * </RadioGroup>
 * <RadioGroup aria-label="Hair colour" className="flex gap-2" value={hair} onValueChange={setHair}>
 *   <ImageChoiceTile shape="swatch" value="any" label="Any" image={<RepeatIcon />} />
 *   <ImageChoiceTile shape="swatch" value="brown" label="Brown" image={<img src="/brown.jpg" alt="" />} />
 * </RadioGroup>
 * ```
 */
export const ImageChoiceTile = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  ImageChoiceTileProps
>(({ className, image, label, shape = "square", ...props }, ref) => {
  if (shape !== "square") {
    const { tile, media, caption } = CAPTIONED_SHAPES[shape];
    return (
      <RadioGroupPrimitive.Item
        ref={ref}
        aria-label={label}
        className={cn(
          "group flex cursor-pointer flex-col items-center gap-2 focus-visible:outline-hidden disabled:cursor-not-allowed",
          tile,
          className,
        )}
        {...props}
      >
        <span className={cn("relative shrink-0 overflow-hidden text-icons-primary", media)}>
          <span className="pointer-events-none absolute inset-0 flex select-none items-center justify-center [&>:not(svg)]:size-full [&>:not(svg)]:object-cover">
            {image}
          </span>
          <span
            data-testid="image-choice-tile-ring"
            className={cn(RING, "shadow-[inset_0_0_0_1px_var(--color-neutral-alphas-50)]")}
          />
        </span>
        <span
          className={cn(
            "w-full truncate text-center text-content-tertiary group-data-[state=checked]:text-content-primary",
            caption,
          )}
          title={label}
        >
          {label}
        </span>
      </RadioGroupPrimitive.Item>
    );
  }

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      aria-label={label}
      className={cn(
        "group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-md bg-surface-secondary focus-visible:outline-hidden disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute inset-0 select-none *:size-full [&>img]:object-cover">
        {image}
      </span>
      <span className="pointer-events-none absolute inset-0 bg-linear-315 from-black/60 to-60% to-transparent" />
      <span data-testid="image-choice-tile-ring" className={RING} />
      <TickCircleOffIcon
        size={24}
        aria-hidden
        className="absolute right-2 bottom-2 text-icons-secondary group-data-[state=checked]:hidden"
      />
      <TickCircleIcon
        size={24}
        filled
        aria-hidden
        className="absolute right-2 bottom-2 hidden text-icons-always-white group-data-[state=checked]:block"
      />
    </RadioGroupPrimitive.Item>
  );
});

ImageChoiceTile.displayName = "ImageChoiceTile";
