import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { forwardRef, useRef, useState } from "react";
import type { DateRange, DayPickerProps } from "react-day-picker";
import { cn } from "../../utils/cn";
import { Button } from "../Button/Button";
import { CheckIcon } from "../Icons/CheckIcon";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { DatePicker } from "./DatePicker";

/** A named preset the caller maps to a date range. The kit does no date maths. */
export interface DateRangePreset {
  /** Stable identifier emitted in `{ type: "preset", presetId }`. */
  id: string;
  /** Visible, already translated label. */
  label: string;
}

/** The applied selection: one of the caller's presets, or an explicit custom range. */
export type DateRangeValue =
  | { type: "preset"; presetId: string }
  | { type: "custom"; range: { from: Date; to: Date } };

/** Calendar options forwarded to the custom range calendar. */
export type DateRangeCalendarProps = Pick<
  DayPickerProps,
  "disabled" | "startMonth" | "endMonth" | "weekStartsOn" | "locale"
>;

/** Props for {@link DateRangePanel}. */
export interface DateRangePanelProps {
  /** Preset rows, in display order. */
  presets: readonly DateRangePreset[];
  /** Label of the last row, which opens the calendar. Omit to offer presets only. Translated by the caller. */
  customRangeLabel?: string;
  /** The applied selection. A custom value checks the Custom range row. Picking that row opens the calendar on the applied range. */
  value: DateRangeValue;
  /**
   * Called with `{ type: "preset", presetId }` as soon as a preset row is picked by click, Space or
   * Enter, including the current one, and with `{ type: "custom", range }` when Apply is clicked.
   * Arrow keys move focus without calling it.
   */
  onValueChange: (value: DateRangeValue) => void;
  /**
   * Called each time a day is picked or unpicked in the calendar, with the range Apply would hand
   * to `onValueChange`, or `undefined` once no day is picked. Use it when the panel sits inside a
   * container with its own confirm button. It never applies anything by itself.
   */
  onDraftChange?: (draft: { from: Date; to: Date } | undefined) => void;
  /** Label of the Apply button. @default "Apply" */
  applyLabel?: string;
  /** Label of the Cancel button. @default "Cancel" */
  cancelLabel?: string;
  /** Called after Cancel drops the draft range and the panel returns to the preset list. */
  onCancel?: () => void;
  /** Bounds, locale and first weekday for the calendar. */
  calendarProps?: DateRangeCalendarProps;
  /** Accessible name of the preset list. Translated by the caller. */
  "aria-label": string;
  /** Additional CSS class name for the root element. */
  className?: string;
}

const CUSTOM_ROW_VALUE = "__custom-range__";
const ROW_CLASS_NAME = [
  "typography-body-small-14px-regular flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-3 py-1.5 text-start text-content-primary outline-none",
  "hover:bg-interaction-hover focus-visible:bg-interaction-hover",
  "data-[state=checked]:bg-menu-item-selected data-[state=checked]:font-semibold data-[state=checked]:hover:bg-interaction-hover data-[state=checked]:focus-visible:bg-interaction-hover",
  "theme-v2:data-[state=checked]:text-content-primary-inverted theme-v2:data-[state=checked]:hover:bg-menu-item-selected-hover theme-v2:data-[state=checked]:focus-visible:bg-menu-item-selected-hover",
].join(" ");

const ARROW_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

interface DateRangeRowProps {
  value: string;
  onClick: () => void;
  children: string;
}

function DateRangeRow({ value, onClick, children }: DateRangeRowProps) {
  return (
    <RadioGroupPrimitive.Item value={value} onClick={onClick} className={ROW_CLASS_NAME}>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <RadioGroupPrimitive.Indicator>
        <CheckIcon className="size-4 shrink-0" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

/**
 * A list of date range presets, with a "Custom range" row that swaps to a one-month calendar when
 * `customRangeLabel` is given. A pointer click, Space or Enter on a row picks it. A preset applies
 * at once, and a custom range applies on Apply, with Cancel returning to the list. It always opens
 * on the list, even when a custom range is applied, so a preset stays reachable. The arrow keys
 * only move focus between rows and never pick one, so a keyboard user can reach a row without
 * applying it. It renders no popover, so it can sit inside a popover or a phone sheet. A container
 * with its own confirm button reads the picked days through `onDraftChange`. The caller maps preset
 * ids to dates.
 *
 * @example
 * ```tsx
 * <DateRangePanel
 *   aria-label="Date range"
 *   presets={[{ id: "7d", label: "Last 7 days" }]}
 *   customRangeLabel="Custom range"
 *   value={value}
 *   onValueChange={setValue}
 * />
 * ```
 */
export const DateRangePanel = forwardRef<HTMLDivElement, DateRangePanelProps>(
  (
    {
      presets,
      customRangeLabel,
      value,
      onValueChange,
      onDraftChange,
      applyLabel = "Apply",
      cancelLabel = "Cancel",
      onCancel,
      calendarProps,
      "aria-label": ariaLabel,
      className,
    },
    ref,
  ) => {
    const appliedRange = value.type === "custom" ? value.range : undefined;
    const [showCalendar, setShowCalendar] = useState(false);
    const [draft, setDraft] = useState<DateRange | undefined>(appliedRange);
    const arrowKeyDown = useRef(false);

    const openCalendar = () => {
      setDraft(appliedRange);
      setShowCalendar(true);
    };

    const pickRow = (rowValue: string) => {
      if (rowValue === CUSTOM_ROW_VALUE) openCalendar();
      else onValueChange({ type: "preset", presetId: rowValue });
    };

    const pickDays = (range: DateRange | undefined) => {
      setDraft(range);
      onDraftChange?.(range?.from && range.to ? { from: range.from, to: range.to } : undefined);
    };

    const apply = () => {
      if (draft?.from && draft.to) {
        onValueChange({ type: "custom", range: { from: draft.from, to: draft.to } });
      }
    };

    const cancel = () => {
      setDraft(undefined);
      setShowCalendar(false);
      onCancel?.();
    };

    if (showCalendar) {
      return (
        <div ref={ref} className={cn("flex flex-col", className)}>
          <DatePicker
            mode="range"
            variant="single"
            size="32"
            showFooter={false}
            defaultMonth={appliedRange?.from}
            selected={draft}
            onSelect={pickDays}
            className="rounded-none border-0 bg-transparent p-0 shadow-none backdrop-blur-none"
            {...calendarProps}
          />
          <div className="grid grid-cols-2 gap-2 pt-4">
            <Button variant="outline" size="32" onClick={cancel}>
              {cancelLabel}
            </Button>
            <Button
              variant="primary"
              size="32"
              disabled={!draft?.from || !draft.to}
              onClick={apply}
            >
              {applyLabel}
            </Button>
          </div>
        </div>
      );
    }

    const rowClick = (rowValue: string) => () => {
      if (!arrowKeyDown.current) pickRow(rowValue);
    };

    return (
      <RadioGroup
        ref={ref}
        aria-label={ariaLabel}
        value={
          value.type === "preset"
            ? value.presetId
            : customRangeLabel === undefined
              ? ""
              : CUSTOM_ROW_VALUE
        }
        className={cn("flex min-w-48 flex-col gap-0.5", className)}
        onKeyDown={(event) => {
          if (ARROW_KEYS.has(event.key)) arrowKeyDown.current = true;
          const row =
            event.target instanceof HTMLElement ? event.target.closest("[role=radio]") : null;
          if (event.key === "Enter" && row instanceof HTMLButtonElement) pickRow(row.value);
        }}
        onKeyUp={() => {
          arrowKeyDown.current = false;
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) arrowKeyDown.current = false;
        }}
      >
        {presets.map((preset) => (
          <DateRangeRow key={preset.id} value={preset.id} onClick={rowClick(preset.id)}>
            {preset.label}
          </DateRangeRow>
        ))}
        {customRangeLabel !== undefined && (
          <>
            <div aria-hidden className="my-1 h-px bg-neutral-alphas-200" />
            <DateRangeRow value={CUSTOM_ROW_VALUE} onClick={rowClick(CUSTOM_ROW_VALUE)}>
              {customRangeLabel}
            </DateRangeRow>
          </>
        )}
      </RadioGroup>
    );
  },
);

DateRangePanel.displayName = "DateRangePanel";
