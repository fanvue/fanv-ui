import type * as React from "react";
import { CloseIcon } from "../Icons/CloseIcon";

/** An applied filter shown inside a `TableToolbarSearch`, e.g. "Platform is Instagram". */
export interface TableToolbarSearchFilter {
  /** Stable key for the filter. */
  id: string;
  /** Secondary text, e.g. "Platform is". */
  name: string;
  /** Primary text, e.g. "Instagram, YouTube". */
  value: string;
  /** 16px icon displayed before the text. */
  icon?: React.ReactNode;
  /** Called when the filter's × button is pressed. */
  onRemove: () => void;
  /** Accessible name of the × button, as one translated string such as "Remove Platform filter". */
  removeLabel: string;
}

/** The applied filters of a `TableToolbarSearch`. */
export interface TableToolbarSearchFiltersProps {
  /** Applied filters, shown between the search icon and the input from the `md` breakpoint up. */
  filters?: readonly TableToolbarSearchFilter[];
}

/** The "Clear all" action of a `TableToolbarSearch`. Its label and handler come as a pair. */
export type TableToolbarSearchClearFiltersProps =
  | {
      /** Label of the "Clear all" action, shown after the input while a filter is applied. */
      clearFiltersLabel: string;
      /** Called when "Clear all" is pressed. */
      onClearFilters: () => void;
    }
  | { clearFiltersLabel?: undefined; onClearFilters?: undefined };

function SearchFilter({ filter }: { filter: TableToolbarSearchFilter }) {
  return (
    <span className="typography-description-12px-regular inline-flex h-6 shrink-0 items-center gap-2 whitespace-nowrap text-content-secondary">
      {filter.icon && (
        <span
          aria-hidden
          className="inline-flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
        >
          {filter.icon}
        </span>
      )}
      <span>
        {filter.name} <span className="text-content-primary">{filter.value}</span>
      </span>
      <button
        type="button"
        aria-label={filter.removeLabel}
        onClick={filter.onRemove}
        className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-xs border-none bg-transparent p-0 text-icons-secondary outline-none hover:text-icons-primary focus-visible:shadow-focus-ring"
      >
        <CloseIcon size={16} />
      </button>
    </span>
  );
}

/**
 * Wraps the search input of a `TableToolbarSearch` and puts the applied filters before it. Without
 * `filters` it renders the input alone. The filters are clipped, never wrapped, so the toolbar
 * keeps its height.
 */
export function SearchFilters({
  filters,
  children,
}: TableToolbarSearchFiltersProps & { children: React.ReactNode }) {
  if (!filters) return children;
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      {filters.length > 0 && (
        <div className="hidden min-w-0 items-center gap-4 overflow-hidden md:flex">
          {filters.map((filter) => (
            <SearchFilter key={filter.id} filter={filter} />
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

/** The "Clear all" text action after the search input, hidden below `md` like the filters. */
export function ClearSearchFilters({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="typography-description-12px-regular hidden h-6 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-xs border-none bg-transparent p-0 text-content-secondary outline-none hover:text-content-primary focus-visible:shadow-focus-ring md:inline-flex"
    >
      {label}
    </button>
  );
}
