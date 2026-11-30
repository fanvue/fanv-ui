import type * as React from "react";
import { cn } from "@/utils/cn";
import { Tag } from "../Tag/Tag";

/** An applied filter shown inside a `TableToolbarSearch`, e.g. "Platform is Instagram". */
export interface TableToolbarSearchFilter {
  /** Stable key for the filter. */
  id: string;
  /** Secondary text, e.g. "Platform is". */
  name: string;
  /** Primary text, e.g. "Instagram, YouTube". */
  value: string;
  /** Called when the filter's × button is pressed. */
  onRemove: () => void;
  /** Accessible name of the × button, as one translated string such as "Remove Platform filter". */
  removeLabel: string;
}

function SearchFilter({
  filter,
  className,
}: {
  filter: TableToolbarSearchFilter;
  className?: string;
}) {
  return (
    <Tag
      className={cn("shrink-0", className)}
      onRemove={filter.onRemove}
      removeLabel={filter.removeLabel}
    >
      <span className="text-content-secondary">{filter.name}</span> {filter.value}
    </Tag>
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
}: {
  filters?: readonly TableToolbarSearchFilter[];
  children: React.ReactNode;
}) {
  if (!filters) return children;
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      {filters.length > 0 && (
        <div className="hidden min-w-0 items-center gap-2 overflow-hidden md:flex">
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
