import * as React from "react";
import { cn } from "@/utils/cn";
import { toggleValue } from "@/utils/toggleValue";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../Drawer/Drawer";
import type { FilterMenuOption } from "../FilterMenu/FilterMenu";

export interface FilterSheetProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Whether the sheet is open. */
  open: boolean;
  /** Called when the sheet asks to open or close, e.g. from × or Escape. */
  onOpenChange: (open: boolean) => void;
  /** The filter's name, shown as the sheet title, e.g. "Platform". */
  title: string;
  /** Label of the Reset action. Translated by the caller. */
  resetLabel: string;
  /** Called when Reset is pressed. The sheet stays open; close it from here if you want to. */
  onReset: () => void;
  /** Greys out Reset, e.g. while the filter is at its default. @default false */
  resetDisabled?: boolean;
  /** Accessible label of the × button. @default "Close drawer" */
  closeLabel?: string;
  /**
   * The filter's controls, such as a {@link FilterSheetCheckList} or a `DateRangePanel` (from
   * `@fanvue/ui/date-picker`). They scroll when taller than the sheet.
   */
  children: React.ReactNode;
}

/**
 * A bottom sheet for one filter on small screens: the filter's name, Reset and × in one header
 * row, and the filter's controls below. Picks apply as they are made, so there is no Apply step.
 * Opening focuses the panel rather than Reset, and Reset moves focus to the panel, since it can
 * disable itself. Escape and the overlay come from `Drawer`. The ref goes to the sheet panel.
 *
 * The sheet has no trigger of its own, so on close focus does not return to what opened it. Pass
 * `onCloseAutoFocus`, call `event.preventDefault()` and focus the opener yourself.
 *
 * @example
 * ```tsx
 * <FilterSheet open={open} onOpenChange={setOpen} title="Platform" resetLabel="Reset"
 *   onReset={() => setPlatforms([])} resetDisabled={platforms.length === 0}>
 *   <FilterSheetCheckList aria-label="Platform" options={platforms} value={picked}
 *     onValueChange={setPicked} />
 * </FilterSheet>
 * ```
 */
export const FilterSheet = React.forwardRef<HTMLDivElement, FilterSheetProps>(
  (
    {
      open,
      onOpenChange,
      title,
      resetLabel,
      onReset,
      resetDisabled = false,
      closeLabel,
      children,
      ...props
    },
    ref,
  ) => {
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const setPanel = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent
          aria-describedby={undefined}
          {...props}
          ref={setPanel}
          position="bottom"
          variant="sheet"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            panelRef.current?.focus();
          }}
        >
          <DrawerHeader closeLabel={closeLabel}>
            <div className="flex items-center justify-between gap-2">
              <DrawerTitle>{title}</DrawerTitle>
              <Button
                variant="tertiary"
                size="32"
                disabled={resetDisabled}
                onClick={() => {
                  onReset();
                  panelRef.current?.focus();
                }}
              >
                {resetLabel}
              </Button>
            </div>
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </DrawerContent>
      </Drawer>
    );
  },
);

FilterSheet.displayName = "FilterSheet";

export interface FilterSheetCheckListProps<V extends string = string>
  extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "children"> {
  /** The choices, in display order. */
  options: readonly FilterMenuOption<V>[];
  /** The ticked values. */
  value: readonly V[];
  /** Called with the new ticked values each time an option is ticked or unticked. */
  onValueChange: (value: V[]) => void;
  /** Accessible name of the group. Translated by the caller. */
  "aria-label": string;
}

function FilterSheetCheckListInner<V extends string>(
  { options, value, onValueChange, className, ...props }: FilterSheetCheckListProps<V>,
  ref: React.ForwardedRef<HTMLFieldSetElement>,
) {
  return (
    <fieldset
      {...props}
      ref={ref}
      className={cn("m-0 flex min-w-0 flex-col gap-4 border-0 px-4 pt-0 pb-6", className)}
    >
      {options.map((option) => (
        <Checkbox
          key={option.value}
          size="16"
          label={option.label}
          checked={value.includes(option.value)}
          onCheckedChange={(checked) =>
            onValueChange(toggleValue(value, option.value, checked === true))
          }
        />
      ))}
    </fieldset>
  );
}

/**
 * A list of tick boxes for a {@link FilterSheet}, where several can be ticked. Each tick calls
 * `onValueChange` at once. It holds no state: pass `value` back in.
 *
 * @example
 * ```tsx
 * <FilterSheetCheckList aria-label="Platform" options={platforms} value={picked}
 *   onValueChange={setPicked} />
 * ```
 */
export const FilterSheetCheckList = React.forwardRef(FilterSheetCheckListInner) as (<
  V extends string,
>(
  props: FilterSheetCheckListProps<V> & React.RefAttributes<HTMLFieldSetElement>,
) => React.ReactElement | null) & { displayName?: string };

FilterSheetCheckList.displayName = "FilterSheetCheckList";
