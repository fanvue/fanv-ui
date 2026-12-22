import type * as React from "react";
import { cn } from "@/utils/cn";
import { TickIcon } from "../Icons/TickIcon";
import type { AutocompleteOption, AutocompleteSize } from "./Autocomplete";
import { CREATE_PREFIX, getLabel } from "./constants";

/** Option text per field size. Options aren't inputs, so a 40px field's keep Body Small on touch screens, like Select's. */
const OPTION_TYPOGRAPHY: Record<AutocompleteSize, string> = {
  "48": "typography-body-default-16px-regular",
  "40": "typography-body-small-14px-regular",
  "32": "typography-body-small-14px-regular",
};

/** The selected row while it is the active row: `Menu Item Selected Hover`, so keyboard focus stays visible. */
const SELECTED_ACTIVE_V2_CLASSES = "theme-v2:bg-menu-item-selected-hover";

/**
 * Under the v2 palette the selected row rests on the soft `Menu Item Selected` fill, like
 * the DropdownMenu and Select rows, and its content keeps its normal colours.
 */
const SELECTED_V2_CLASSES = "theme-v2:bg-menu-item-selected";

export function AutocompleteOptionItem({
  option,
  optionId,
  index,
  isSelected,
  isActive,
  onSelect,
  onMouseEnter,
  renderOption,
  size,
}: {
  option: AutocompleteOption;
  optionId: string;
  index: number;
  isSelected: boolean;
  isActive: boolean;
  onSelect: () => void;
  onMouseEnter: () => void;
  renderOption?: (
    option: AutocompleteOption,
    state: { selected: boolean; active: boolean },
  ) => React.ReactNode;
  size: AutocompleteSize;
}) {
  const isCreate = option.value.startsWith(CREATE_PREFIX);

  return (
    <div
      id={optionId}
      role="option"
      tabIndex={-1}
      aria-selected={isSelected}
      aria-disabled={option.disabled || undefined}
      data-option-index={index}
      className={cn(
        OPTION_TYPOGRAPHY[size],
        "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-xs py-2 pr-2 pl-3 text-content-primary outline-none",
        isActive && "bg-neutral-alphas-100",
        isSelected && SELECTED_V2_CLASSES,
        isSelected && isActive && SELECTED_ACTIVE_V2_CLASSES,
        option.disabled && "pointer-events-none opacity-50",
        isCreate && "italic",
      )}
      onMouseEnter={onMouseEnter}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => {
        if (!option.disabled) onSelect();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (!option.disabled) onSelect();
        }
      }}
    >
      {renderOption ? (
        <>
          {renderOption(option, { selected: isSelected, active: isActive })}
          {isSelected && (
            <span
              aria-hidden="true"
              className="theme-v2:flex ml-auto hidden size-4 shrink-0 items-center justify-center"
            >
              <TickIcon size={16} className="text-content-primary" />
            </span>
          )}
        </>
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate">{getLabel(option)}</span>
          {isSelected && (
            <span className="ml-auto flex size-4 shrink-0 items-center justify-center">
              <TickIcon size={16} className="text-content-primary" />
            </span>
          )}
        </>
      )}
    </div>
  );
}
