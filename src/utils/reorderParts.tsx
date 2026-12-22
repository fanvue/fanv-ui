import type * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";
import type { ReorderActions, ReorderLifted } from "./useReorderDrag";

/**
 * The line that marks where a dragged row will land, `top` px down the `relative` element that
 * holds {@link useReorderDrag}'s `groupRef`. Renders nothing while there is no drop target.
 */
export function ReorderDropIndicator({ top }: { top: number | undefined }) {
  if (top === undefined) return null;
  return (
    <div
      aria-hidden="true"
      data-reorder-indicator=""
      className="pointer-events-none absolute inset-x-3 z-10 flex -translate-y-1/2 items-center"
      style={{ top }}
    >
      <span className="size-2 shrink-0 rounded-full bg-content-primary" />
      <span className="h-0.5 min-w-0 flex-1 rounded-full bg-content-primary" />
    </div>
  );
}

/**
 * The floating copy of a lifted row, portalled to `container`. Anchored at the viewport origin
 * and moved by the reorder engine with a transform, so each pointer move is compositor work only.
 * `className` lays out the row inside the frosted surface.
 */
export function ReorderGhost({
  lifted,
  registerGhost,
  container = document.body,
  className,
  children,
}: {
  lifted: ReorderLifted;
  registerGhost: ReorderActions["registerGhost"];
  container?: Element;
  className?: string;
  children: React.ReactNode;
}) {
  return createPortal(
    <div
      aria-hidden="true"
      data-reorder-ghost=""
      ref={registerGhost}
      className="pointer-events-none fixed top-0 left-0 will-change-transform"
      style={{ width: lifted.width, zIndex: lifted.zIndex }}
    >
      {/*
       * The design draws the floating copy as frosted glass — a translucent
       * surface with a heavy backdrop blur and no drop shadow (the same
       * treatment the panel itself gets) — so what the ghost passes over
       * smears through it.
       */}
      <div className="overflow-hidden rounded-sm bg-surface-primary/65 backdrop-blur-[20px]">
        <div className={cn("bg-neutral-alphas-100", className)}>{children}</div>
      </div>
    </div>,
    container,
  );
}
