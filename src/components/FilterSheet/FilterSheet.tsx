import * as React from "react";
import { cn } from "@/utils/cn";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../Drawer/Drawer";

export interface FilterSheetProps {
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
  /** The filter's controls, such as a {@link FilterSheetCheckList} or a `DateRangePanel`. */
  children: React.ReactNode;
  /** Additional CSS class name for the sheet panel. */
  className?: string;
}

/**
 * A bottom sheet for one filter on small screens: the filter's name, Reset and × in one header
 * row, and the filter's controls below. Picks apply as they are made, so there is no Apply step.
 * Focus, Escape and the overlay come from `Drawer`. The ref goes to the sheet panel.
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
      className,
    },
    ref,
  ) => (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        ref={ref}
        position="bottom"
        variant="sheet"
        aria-describedby={undefined}
        className={className}
      >
        <DrawerHeader closeLabel={closeLabel}>
          <div className="flex items-center justify-between gap-2">
            <DrawerTitle>{title}</DrawerTitle>
            <Button variant="tertiary" size="32" disabled={resetDisabled} onClick={onReset}>
              {resetLabel}
            </Button>
          </div>
        </DrawerHeader>
        {children}
      </DrawerContent>
    </Drawer>
  ),
);

FilterSheet.displayName = "FilterSheet";

/** One choice in a {@link FilterSheetCheckList}. */
export interface FilterSheetOption<V extends string = string> {
  /** Value reported through `onValueChange`. */
  value: V;
  /** Visible label. */
  label: string;
}

export interface FilterSheetCheckListProps<V extends string = string> {
  /** The choices, in display order. */
  options: readonly FilterSheetOption<V>[];
  /** The ticked values. */
  value: readonly V[];
  /** Called with the new ticked values each time an option is ticked or unticked. */
  onValueChange: (value: V[]) => void;
  /** Accessible name of the group. Translated by the caller. */
  "aria-label": string;
  /** Additional CSS class name for the list. */
  className?: string;
}

function FilterSheetCheckListInner<V extends string>(
  { options, value, onValueChange, className, ...props }: FilterSheetCheckListProps<V>,
  ref: React.ForwardedRef<HTMLFieldSetElement>,
) {
  return (
    <fieldset
      ref={ref}
      aria-label={props["aria-label"]}
      className={cn("m-0 flex min-w-0 flex-col gap-4 border-0 px-4 pt-0 pb-6", className)}
    >
      {options.map((option) => (
        <Checkbox
          key={option.value}
          size="16"
          label={option.label}
          checked={value.includes(option.value)}
          onCheckedChange={(checked) =>
            onValueChange(
              checked === true
                ? [...value, option.value]
                : value.filter((item) => item !== option.value),
            )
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
