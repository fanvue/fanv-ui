import type * as React from "react";
import { cn } from "../../utils/cn";
import { withMorphPanel } from "../MorphPanel/MorphPanel";

export function DialogAsideLayout({
  aside,
  asideLabel,
  wide,
  step,
  cardClassName,
  children,
}: {
  aside: React.ReactNode;
  asideLabel?: string;
  wide: boolean;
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
