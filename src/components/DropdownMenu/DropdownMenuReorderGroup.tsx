import * as React from "react";
import { cn } from "../../utils/cn";
import { defaultReorderAnnouncement, useReorderDrag } from "../../utils/useReorderDrag";
import { DropdownMenuVariantContext } from "./context";
import {
  type DropdownMenuReorderDetail,
  ReorderActionsContext,
  ReorderLiftedContext,
} from "./reorderShared";

const DEFAULT_REORDER_INSTRUCTIONS = "Press the up and down arrow keys to move this item.";

/** Props for the {@link DropdownMenuReorderGroup} component. */
export interface DropdownMenuReorderGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /**
   * Item values in their current order. Must contain one entry per
   * {@link DropdownMenuReorderItem} child, in the same order the children are
   * rendered.
   */
  values: string[];
  /**
   * Fires after a drop or a keyboard move completes with the new order, plus
   * which item moved and from/to where — enough to call a move-to-position
   * API without diffing the arrays.
   */
  onReorder: (values: string[], detail: DropdownMenuReorderDetail) => void;
  /**
   * Builds the text announced to screen readers after a move. Override to
   * localise it.
   * @default ({ label, to, total }) => `${label} moved to position ${to + 1} of ${total}`
   */
  getAnnouncement?: (detail: DropdownMenuReorderDetail) => string;
  /**
   * Screen-reader instructions attached to every drag handle. Override to
   * localise them.
   * @default "Press the up and down arrow keys to move this item."
   */
  instructions?: string;
}

/**
 * A drag-to-reorder list of {@link DropdownMenuReorderItem} rows within a
 * dropdown menu — the "Reorganise" mode of `V2 Menu Dropdown`. Rows are
 * dragged with the pointer (from anywhere on the row with a mouse, from the
 * drag handle on touch) or moved with ArrowUp/ArrowDown on the focused
 * handle. Works in both the `"menu"` and `"sheet"` variants — for a long
 * list in a sheet, give the scrolling ancestor `overflow-y-auto` (the sheet
 * only caps its height) so edge auto-scroll has something to scroll.
 *
 * Inside a `"menu"`, Tab cycles through the handles and any header actions
 * (Radix menus otherwise swallow Tab), and the first handle takes focus when
 * the menu opens straight into the group.
 *
 * Pair with a {@link DropdownMenuHeader} whose `actions` contains a commit
 * button to exit the reorder mode.
 *
 * @example
 * ```tsx
 * <DropdownMenuReorderGroup
 *   values={folders.map((folder) => folder.id)}
 *   onReorder={(_, { value, to }) => moveFolder(value, to)}
 *   aria-label="Reorder folders"
 * >
 *   {folders.map((folder) => (
 *     <DropdownMenuReorderItem key={folder.id} value={folder.id} label={folder.name}>
 *       {folder.name}
 *     </DropdownMenuReorderItem>
 *   ))}
 * </DropdownMenuReorderGroup>
 * ```
 */
export const DropdownMenuReorderGroup = React.forwardRef<
  HTMLDivElement,
  DropdownMenuReorderGroupProps
>(
  (
    {
      values,
      onReorder,
      getAnnouncement = defaultReorderAnnouncement,
      instructions = DEFAULT_REORDER_INSTRUCTIONS,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const variant = React.useContext(DropdownMenuVariantContext);
    const { groupRef, actions, lifted, indicatorTop, announcement } = useReorderDrag({
      values,
      onReorder,
      getAnnouncement,
    });

    // Keyboard reachability inside a Radix menu. Radix parks focus on the menu
    // content when it opens and moves it only between menu items — which
    // these rows are not — so without help a keyboard user could never reach
    // a handle. When the menu opens straight into the group, the first handle
    // takes focus once Radix has finished its own focus work. And if focus has
    // fallen to <body> (the control that switched the menu into reorder mode
    // unmounted under it), Tab lands on the first handle instead of leaving
    // the menu for the page behind it.
    React.useEffect(() => {
      if (variant !== "menu") return;
      const group = groupRef.current;
      const menu = group?.closest<HTMLElement>('[role="menu"]') ?? null;
      // Nothing to do outside a menu (the sheet variant, or a bare group).
      if (group === null || menu === null) return;
      const doc = group.ownerDocument;
      const focusFirstHandle = () => {
        const handle = group.querySelector<HTMLElement>("button:not(:disabled)");
        if (handle === null) return false;
        handle.focus({ preventScroll: true });
        return true;
      };
      const frame = requestAnimationFrame(() => {
        const active = doc.activeElement;
        const parkedOnMenu = active === null || active === doc.body || active === menu;
        // A menu that also lists regular items keeps Radix's item-first
        // navigation; only claim focus when the group is all there is.
        const hasMenuItems = menu.querySelector('[role^="menuitem"]') !== null;
        if (parkedOnMenu && !hasMenuItems) focusFirstHandle();
      });
      const rescueTab = (event: KeyboardEvent) => {
        if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
        const active = doc.activeElement;
        if (active !== null && active !== doc.body) return;
        if (menu.getAttribute("data-state") !== "open") return;
        if (focusFirstHandle()) event.preventDefault();
      };
      doc.addEventListener("keydown", rescueTab, true);
      return () => {
        cancelAnimationFrame(frame);
        doc.removeEventListener("keydown", rescueTab, true);
      };
    }, [variant, groupRef]);

    return (
      // biome-ignore lint/a11y/useSemanticElements: <fieldset> carries form semantics and default styling we don't want inside a menu; role="group" is the correct ARIA pattern here
      <div
        ref={(node) => {
          groupRef.current = node;
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        role="group"
        data-dropdown-menu-tab-stops=""
        className={cn("relative flex w-full flex-col", className)}
        {...props}
      >
        <ReorderActionsContext.Provider value={actions}>
          <ReorderLiftedContext.Provider value={lifted}>{children}</ReorderLiftedContext.Provider>
        </ReorderActionsContext.Provider>
        {indicatorTop !== undefined && (
          <div
            aria-hidden="true"
            data-reorder-indicator=""
            className="pointer-events-none absolute inset-x-3 z-10 flex -translate-y-1/2 items-center"
            style={{ top: indicatorTop }}
          >
            <span className="size-2 shrink-0 rounded-full bg-content-primary" />
            <span className="h-0.5 min-w-0 flex-1 rounded-full bg-content-primary" />
          </div>
        )}
        <span id={actions.instructionsId} className="sr-only">
          {instructions}
        </span>
        {/* biome-ignore lint/a11y/useSemanticElements: <output> is not appropriate here; using role="status" for live region announcements */}
        <span role="status" aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </div>
    );
  },
);
DropdownMenuReorderGroup.displayName = "DropdownMenuReorderGroup";
