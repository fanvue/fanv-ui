import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as React from "react";
import { cn } from "../../utils/cn";
import { TickCircleIcon } from "../Icons/TickCircleIcon";
import { TickCircleOffIcon } from "../Icons/TickCircleOffIcon";

export interface ImageChoiceTileProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    "asChild" | "children" | "aria-label"
  > {
  /** Image filling the tile, usually an `<img alt="">`. It is cropped to cover the square. */
  image: React.ReactNode;
  /** Accessible name of the choice, read by screen readers. The tile shows no visible text. */
  label: string;
}

/**
 * A square image option with a check and a selected ring, for picking one image from a
 * grid. It is a radio, so place tiles inside a {@link RadioGroup}, which gives single
 * selection, arrow-key focus and `radiogroup` semantics. Give the group an `aria-label`.
 *
 * @example
 * ```tsx
 * <RadioGroup aria-label="Looks" className="grid grid-cols-2 gap-2" value={look} onValueChange={setLook}>
 *   <ImageChoiceTile value="look-1" label="Look 1" image={<img src="/look-1.jpg" alt="" />} />
 *   <ImageChoiceTile value="look-2" label="Look 2" image={<img src="/look-2.jpg" alt="" />} />
 * </RadioGroup>
 * ```
 */
export const ImageChoiceTile = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  ImageChoiceTileProps
>(({ className, image, label, ...props }, ref) => {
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
      <span
        data-testid="image-choice-tile-ring"
        className="pointer-events-none absolute inset-0 rounded-[inherit] group-focus-visible:shadow-focus-ring group-data-[state=checked]:group-not-focus-visible:shadow-[inset_0_0_0_2px_var(--color-border-selected)] forced-colors:border forced-colors:group-data-[state=checked]:border-3"
      />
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
