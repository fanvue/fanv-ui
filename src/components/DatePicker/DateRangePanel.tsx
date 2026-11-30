import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { forwardRef, useRef } from "react";
import { cn } from "../../utils/cn";
import { CheckIcon } from "../Icons/CheckIcon";
import { RadioGroup } from "../RadioGroup/RadioGroup";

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

/** Props for {@link DateRangePanel}. */
export interface DateRangePanelProps {
  /** Preset rows, in display order. */
  presets: readonly DateRangePreset[];
  /** The applied selection. The row of a preset value shows a check. */
  value: DateRangeValue;
  /** Called with `{ type: "preset", presetId }` as soon as a row is picked by click, Space or Enter, including the current one. Arrow keys move focus without calling it. */
  onValueChange: (value: DateRangeValue) => void;
  /** Accessible name of the preset list. Translated by the caller. */
  "aria-label": string;
  /** Additional CSS class name for the root element. */
  className?: string;
}

const ROW_CLASS_NAME = [
  "typography-body-small-14px-regular flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-3 py-1.5 text-start text-content-primary outline-none",
  "hover:bg-interaction-hover focus-visible:bg-interaction-hover",
  "data-[state=checked]:bg-menu-item-selected data-[state=checked]:font-semibold data-[state=checked]:hover:bg-interaction-hover data-[state=checked]:focus-visible:bg-interaction-hover",
  "theme-v2:data-[state=checked]:text-content-primary-inverted theme-v2:data-[state=checked]:hover:bg-menu-item-selected-hover theme-v2:data-[state=checked]:focus-visible:bg-menu-item-selected-hover",
].join(" ");

const ARROW_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

/**
 * A list of date range presets. A pointer click, Space or Enter on a row applies it at once. The
 * arrow keys only move focus between rows and never apply one, so a keyboard user can reach a row
 * without picking it. It renders no popover, so it can sit inside a popover or a phone sheet. The
 * caller maps preset ids to dates.
 *
 * @example
 * ```tsx
 * <DateRangePanel
 *   aria-label="Date range"
 *   presets={[{ id: "7d", label: "Last 7 days" }]}
 *   value={value}
 *   onValueChange={setValue}
 * />
 * ```
 */
export const DateRangePanel = forwardRef<HTMLDivElement, DateRangePanelProps>(
  ({ presets, value, onValueChange, "aria-label": ariaLabel, className }, ref) => {
    const arrowKeyDown = useRef(false);
    const pick = (presetId: string) => onValueChange({ type: "preset", presetId });

    return (
      <RadioGroup
        ref={ref}
        aria-label={ariaLabel}
        value={value.type === "preset" ? value.presetId : ""}
        className={cn("flex min-w-48 flex-col gap-0.5", className)}
        onKeyDown={(event) => {
          if (ARROW_KEYS.has(event.key)) arrowKeyDown.current = true;
          const row =
            event.target instanceof HTMLElement ? event.target.closest("[role=radio]") : null;
          if (event.key === "Enter" && row instanceof HTMLButtonElement) pick(row.value);
        }}
        onKeyUp={() => {
          arrowKeyDown.current = false;
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) arrowKeyDown.current = false;
        }}
      >
        {presets.map((preset) => (
          <RadioGroupPrimitive.Item
            key={preset.id}
            value={preset.id}
            onClick={() => {
              if (!arrowKeyDown.current) pick(preset.id);
            }}
            className={ROW_CLASS_NAME}
          >
            <span className="min-w-0 flex-1 truncate">{preset.label}</span>
            <RadioGroupPrimitive.Indicator>
              <CheckIcon className="size-4 shrink-0" />
            </RadioGroupPrimitive.Indicator>
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroup>
    );
  },
);

DateRangePanel.displayName = "DateRangePanel";
