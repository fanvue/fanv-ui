import * as React from "react";
import type { ReorderActions, ReorderDetail, ReorderLifted } from "../../utils/useReorderDrag";

// Types, contexts and the grip glyph shared by DropdownMenuReorderGroup and
// DropdownMenuReorderItem. Internal to the DropdownMenu directory.
// The `V2 Menu Item` drag handle glyph (2×3 dot grip). Inlined rather than
// added to `src/components/Icons` because that directory is generated from
// Figma exports and hand-written files there are overwritten by icons:sync.
export function DragHandleDots(props: React.SVGAttributes<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="5.333" cy="2.667" r="1.333" />
      <circle cx="5.333" cy="8" r="1.333" />
      <circle cx="5.333" cy="13.333" r="1.333" />
      <circle cx="10.667" cy="2.667" r="1.333" />
      <circle cx="10.667" cy="8" r="1.333" />
      <circle cx="10.667" cy="13.333" r="1.333" />
    </svg>
  );
}

/** Describes a completed reorder: which item moved and where. */
export type DropdownMenuReorderDetail = ReorderDetail;

export const ReorderActionsContext = React.createContext<ReorderActions | null>(null);
// Separate from the actions so rows re-render only when a lift starts or ends,
// not on every drop-index change (which only the group's indicator needs).
export const ReorderLiftedContext = React.createContext<ReorderLifted | null>(null);
