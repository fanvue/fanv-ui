import { forwardRef, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover/Popover";
import { DateRangePanel, type DateRangePanelProps } from "./DateRangePanel";

/** Props for {@link DateRangePicker}. */
export interface DateRangePickerProps
  extends Omit<DateRangePanelProps, "className" | "onDraftChange"> {
  /** The trigger element, rendered as the popover trigger. It shows no value, so the caller owns its label. */
  children: React.ReactElement;
  /** Accessible name of the popover dialog and of the preset list inside it. Translated by the caller. */
  "aria-label": string;
}

/**
 * A {@link DateRangePanel} in a popover under a caller-supplied trigger. The popover closes after
 * a preset pick, Apply and Cancel. Closing it any other way drops an unapplied range.
 *
 * @example
 * ```tsx
 * <DateRangePicker
 *   aria-label="Date range"
 *   presets={presets}
 *   customRangeLabel="Custom range"
 *   value={value}
 *   onValueChange={setValue}
 * >
 *   <TableToolbarAction icon={<ChevronDownIcon />}>Date</TableToolbarAction>
 * </DateRangePicker>
 * ```
 */
export const DateRangePicker = forwardRef<HTMLDivElement, DateRangePickerProps>(
  ({ children, onValueChange, onCancel, "aria-label": ariaLabel, ...panelProps }, ref) => {
    const [open, setOpen] = useState(false);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>{children}</PopoverTrigger>
        <PopoverContent ref={ref} aria-label={ariaLabel}>
          <DateRangePanel
            {...panelProps}
            aria-label={ariaLabel}
            onValueChange={(next) => {
              onValueChange(next);
              setOpen(false);
            }}
            onCancel={() => {
              onCancel?.();
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    );
  },
);

DateRangePicker.displayName = "DateRangePicker";
