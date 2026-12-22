import { Slot } from "@radix-ui/react-slot";
import type * as React from "react";
import { cn } from "../../utils/cn";
import { withMorphPanel } from "../MorphPanel/MorphPanel";

// Slot joins the child's classes without tailwind-merge, so every docked edge and size is set here.
const DOCKED_FALLBACK_CLASSES = cn(
  "max-sm:-mx-4 max-sm:mt-auto max-sm:mb-0 max-sm:rounded-t-lg max-sm:rounded-b-none",
  // token-exempt: Figma's docked bar is 66px tall, with 16px top padding less its 1px border.
  "max-sm:min-h-[66px] max-sm:pt-[15px]",
  "max-sm:w-auto max-sm:max-w-none max-sm:h-auto max-sm:self-stretch",
  "max-sm:border max-sm:border-b-0 max-sm:shadow-none",
  "max-sm:border-border-primary max-sm:bg-surface-primary max-sm:px-4",
  "max-sm:pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]",
);

export function DialogAsideLayout({
  aside,
  asideLabel,
  wide,
  fallback,
  docked,
  step,
  cardClassName,
  children,
}: {
  aside: React.ReactNode;
  asideLabel?: string;
  wide: boolean;
  fallback?: React.ReactElement;
  docked: boolean;
  step?: number;
  cardClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div
        data-slot="dialog-card"
        className={cn(
          "flex min-h-0 min-w-0 flex-1 flex-col",
          "sm:dialog-max-h-dynamic sm:relative sm:w-screen sm:flex-none sm:overflow-hidden sm:rounded-lg sm:p-6",
          cardClassName,
        )}
      >
        {withMorphPanel(step, children)}
        {fallback && (
          <Slot
            data-slot="dialog-aside-fallback"
            className={cn(
              // token-exempt: the widths where the aside fits beside the card, as on the aside below.
              wide ? "min-[1440px]:hidden" : "min-[1360px]:hidden",
              docked && DOCKED_FALLBACK_CLASSES,
            )}
          >
            {fallback}
          </Slot>
        )}
      </div>
      <aside
        data-slot="dialog-aside"
        aria-label={asideLabel}
        className={cn(
          "absolute top-0 left-full ml-10 hidden w-[370px] flex-col",
          wide ? "min-[1440px]:flex" : "min-[1360px]:flex",
          "dialog-max-h-dynamic overflow-y-auto rounded-lg border border-border-primary bg-surface-primary p-6",
        )}
      >
        {aside}
      </aside>
    </>
  );
}
