import * as React from "react";
import { cn } from "../../utils/cn";

/** Illustration-led {@link DialogHeader} layout: the controls row, the graphic, then the centred title. */
export const DialogGraphicHeaderLayout = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    graphic: React.ReactNode;
    backButton: React.ReactNode;
    actionsSlot: React.ReactNode;
    closeButton: React.ReactNode;
    descriptionNode: React.ReactNode;
  }
>(
  (
    {
      graphic,
      backButton,
      actionsSlot,
      closeButton,
      descriptionNode,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-layout="graphic"
      className={cn("flex shrink-0 flex-col items-center gap-4 text-center", className)}
      {...props}
    >
      <div className="flex w-full flex-col items-center">
        {(backButton || actionsSlot || closeButton) && (
          <div className="flex w-full items-start justify-between">
            {backButton || <span />}
            {actionsSlot ? (
              <div className="flex items-start gap-4">
                {actionsSlot}
                {closeButton}
              </div>
            ) : (
              closeButton
            )}
          </div>
        )}
        <div data-slot="dialog-graphic" className="flex size-20 items-center justify-center">
          {graphic}
        </div>
      </div>
      <div className="flex w-full min-w-0 flex-col gap-1">
        {children}
        {descriptionNode}
      </div>
    </div>
  ),
);
DialogGraphicHeaderLayout.displayName = "DialogGraphicHeaderLayout";
