import * as React from "react";
import { cn } from "@/utils/cn";
import { toggleValue } from "@/utils/toggleValue";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import {
  Dialog,
  DialogBody,
  DialogContent,
  type DialogContentProps,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../Dialog/Dialog";
import type { FilterMenuOption } from "../FilterMenu/FilterMenu";

export interface FilterSheetProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Whether the sheet is open. */
  open: boolean;
  /** Called when the sheet asks to open or close, e.g. from ×, Escape or Confirm. */
  onOpenChange: (open: boolean) => void;
  /** The filter's name, shown as the sheet title, e.g. "Platform". */
  title: string;
  /** Label of the Reset button. Translated by the caller. */
  resetLabel: string;
  /** Called when Reset is pressed. Clear the draft here; the sheet stays open. */
  onReset: () => void;
  /** Greys out Reset, e.g. while the draft is at its default. @default false */
  resetDisabled?: boolean;
  /** Label of the Confirm button. Translated by the caller. */
  confirmLabel: string;
  /** Called when Confirm is pressed. Apply the draft here; the sheet then closes. */
  onConfirm: () => void;
  /** Accessible label of the × button. @default "Close" */
  closeLabel?: string;
  /**
   * Called as focus leaves the sheet on close. The sheet has no trigger, so call
   * `event.preventDefault()` here and focus the control that opened it.
   */
  onCloseAutoFocus?: DialogContentProps["onCloseAutoFocus"];
  /**
   * The filter's controls, such as a {@link FilterSheetCheckList} or a `DateRangePanel` (from
   * `@fanvue/ui/date-picker`), bound to the caller's draft. They scroll when taller than the
   * sheet.
   */
  children: React.ReactNode;
}

/**
 * One filter in a dialog that shows as the v2 mobile card on small screens: the filter's name and
 * × on top, its controls in the middle, and Reset and Confirm at the bottom. Picks apply on
 * Confirm, so keep a draft of the value while the sheet is open: Confirm calls `onConfirm` and
 * closes, while ×, Escape and the overlay close without it, so drop the draft then. Reset moves
 * focus to the panel, since it can disable itself. While more controls sit below the fold, the
 * list fades out at the bottom. The ref goes to the panel.
 *
 * The sheet has no trigger of its own, so on close focus does not return to what opened it. Pass
 * `onCloseAutoFocus`, call `event.preventDefault()` and focus the opener yourself.
 *
 * @example
 * ```tsx
 * <FilterSheet open={open} onOpenChange={setOpen} title="Platform" resetLabel="Reset"
 *   onReset={() => setDraft([])} resetDisabled={draft.length === 0} confirmLabel="Confirm"
 *   onConfirm={() => setPlatforms(draft)}>
 *   <FilterSheetCheckList aria-label="Platform" options={platforms} value={draft}
 *     onValueChange={setDraft} />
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
      confirmLabel,
      onConfirm,
      closeLabel,
      children,
      ...props
    },
    ref,
  ) => {
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const [moreBelow, setMoreBelow] = React.useState(false);
    const observerRef = React.useRef<ResizeObserver | null>(null);
    const watchBody = React.useCallback((body: HTMLDivElement | null) => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      if (!body) return;
      const update = () => setMoreBelow(body.scrollHeight - body.scrollTop - body.clientHeight > 1);
      update();
      body.onscroll = update;
      const observer = new ResizeObserver(update);
      observer.observe(body);
      if (body.firstElementChild) observer.observe(body.firstElementChild);
      observerRef.current = observer;
    }, []);
    const setPanel = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          aria-describedby={undefined}
          {...props}
          ref={setPanel}
          size="sm"
          mobilePresentation="card"
        >
          <DialogHeader closeLabel={closeLabel}>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <DialogBody
            ref={watchBody}
            className={cn(
              "pt-1 pb-0 sm:pt-3",
              moreBelow &&
                "[mask-image:linear-gradient(to_bottom,black_calc(100%-2rem),transparent)]",
            )}
          >
            {children}
          </DialogBody>
          <DialogFooter className="pt-3 sm:pt-5">
            <Button
              variant="outline"
              disabled={resetDisabled}
              onClick={() => {
                onReset();
                panelRef.current?.focus();
              }}
            >
              {resetLabel}
            </Button>
            <Button
              onClick={() => {
                if (!open) return;
                onConfirm();
                onOpenChange(false);
              }}
            >
              {confirmLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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
  const baseId = React.useId();
  return (
    <fieldset
      {...props}
      ref={ref}
      className={cn("m-0 flex min-w-0 flex-col border-0 p-0 sm:gap-4", className)}
    >
      {options.map((option, index) => (
        <label
          key={option.value}
          htmlFor={`${baseId}-${index}-box`}
          className="typography-body-default-16px-semibold flex min-h-10 cursor-pointer items-center gap-2 text-content-primary sm:min-h-0"
        >
          <Checkbox
            id={`${baseId}-${index}-box`}
            size="16"
            aria-labelledby={`${baseId}-${index}-label`}
            checked={value.includes(option.value)}
            onCheckedChange={(checked) =>
              onValueChange(toggleValue(value, option.value, checked === true))
            }
          />
          <span id={`${baseId}-${index}-label`}>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/**
 * A list of tick boxes for a {@link FilterSheet}, where several can be ticked. Each row is a
 * 40px tap target below the `sm` breakpoint, where the sheet shows as the mobile card. Each tick calls `onValueChange` at once, so bind it to the
 * sheet's draft. It holds no state: pass `value` back in.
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
