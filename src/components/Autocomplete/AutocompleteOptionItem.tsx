import type * as React from "react";
import { cn } from "@/utils/cn";
import { CheckIcon } from "../Icons/CheckIcon";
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
 * The selected row inverts under the v2 palette, on `Menu Item Selected` like the
 * DropdownMenu and Select rows. Content passed through `renderOption` keeps its own
 * text and icon tokens, so the row re-points those tokens to their inverted values
 * and any custom content inverts with it.
 */
const SELECTED_V2_CLASSES = [
  "theme-v2:bg-menu-item-selected theme-v2:text-content-primary-inverted",
  "theme-v2:[--color-content-primary:var(--color-content-primary-inverted)]",
  "theme-v2:[--color-content-secondary:var(--color-content-secondary-inverted)]",
  "theme-v2:[--color-content-tertiary:var(--color-content-secondary-inverted)]",
  "theme-v2:[--color-icons-primary:var(--color-icons-primary-inverted)]",
  "theme-v2:[--color-icons-secondary:var(--color-icons-secondary-inverted)]",
  "theme-v2:[--color-icons-tertiary:var(--color-icons-secondary-inverted)]",
];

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
        renderOption(option, { selected: isSelected, active: isActive })
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate">{getLabel(option)}</span>
          {isSelected && (
            <span className="ml-auto flex size-4 shrink-0 items-center justify-center">
              <CheckIcon className="size-4 text-content-primary theme-v2:text-icons-primary-inverted" />
            </span>
          )}
        </>
      )}
    </div>
  );
}
