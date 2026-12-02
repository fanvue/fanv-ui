import * as React from "react";
import { cn } from "@/utils/cn";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover/Popover";
import { Tag } from "../Tag/Tag";
import { useFittingCount } from "./useFittingCount";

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

const ENTER_CLASS =
  "motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:animate-in motion-safe:duration-150";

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
 * `filters` it renders the input alone.
 */
export function SearchFilters({
  filters,
  formatHiddenFilters,
  children,
}: {
  filters?: readonly TableToolbarSearchFilter[];
  formatHiddenFilters?: (count: number) => string;
  children: React.ReactNode;
}) {
  if (!filters) return children;
  return (
    <SearchFiltersSlot filters={filters} formatHiddenFilters={formatHiddenFilters}>
      {children}
    </SearchFiltersSlot>
  );
}

interface SearchFiltersSlotProps {
  filters: readonly TableToolbarSearchFilter[];
  formatHiddenFilters?: (count: number) => string;
  children: React.ReactNode;
}

/**
 * The input keeps at least 96px. A filter is shown whole or counted in the "+N" tag, never cut, so
 * when none fits only "+N" shows. "+N" opens a popover listing the hidden filters. The ruler's
 * `right-26` is the input's `min-w-24`, set in `TableToolbarSearch`, plus the wrapper's `gap-2`:
 * change them together.
 */
function SearchFiltersSlot({ filters, formatHiddenFilters, children }: SearchFiltersSlotProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const rulerRef = React.useRef<HTMLDivElement>(null);
  const refocusInput = React.useRef(false);
  const fittingCount = useFittingCount(rulerRef, filters.length);
  const nothingFits = fittingCount === -1;
  const visibleCount = nothingFits ? 0 : Math.min(fittingCount ?? filters.length, filters.length);
  const hiddenCount = filters.length - visibleCount;

  React.useEffect(() => {
    if (hiddenCount === 0 && refocusInput.current) {
      refocusInput.current = false;
      wrapperRef.current?.querySelector("input")?.focus();
    }
  }, [hiddenCount]);

  return (
    <div ref={wrapperRef} className="relative flex min-w-0 flex-1 items-center gap-2">
      <div
        ref={rulerRef}
        aria-hidden
        inert
        className="pointer-events-none invisible absolute top-0 right-26 left-0 h-0 overflow-hidden"
      >
        <div className="flex w-max items-center gap-2">
          {filters.map((filter) => (
            <SearchFilter key={filter.id} filter={filter} />
          ))}
          <Tag>{`+${Math.max(filters.length - 1, 1)}`}</Tag>
        </div>
      </div>
      {filters.length > 0 && !nothingFits && (
        <div
          className={cn(
            "flex min-w-0 items-center gap-2",
            fittingCount === null && "hidden md:flex",
          )}
        >
          {filters.slice(0, visibleCount).map((filter) => (
            <SearchFilter key={filter.id} filter={filter} className={ENTER_CLASS} />
          ))}
          {hiddenCount > 0 && (
            <HiddenFilters
              filters={filters.slice(visibleCount)}
              label={formatHiddenFilters?.(hiddenCount)}
              refocusInput={refocusInput}
            />
          )}
        </div>
      )}
      {children}
    </div>
  );
}

function HiddenFilters({
  filters,
  label,
  refocusInput,
}: {
  filters: readonly TableToolbarSearchFilter[];
  label?: string;
  refocusInput: React.MutableRefObject<boolean>;
}) {
  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) refocusInput.current = false;
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={label}
          className="relative isolate inline-flex shrink-0 cursor-pointer rounded-2xs border-none bg-transparent p-0 outline-hidden before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-tag-hover-overlay before:opacity-0 hover:before:opacity-100 focus-visible:shadow-focus-ring"
        >
          <Tag key={filters.length} aria-hidden={label ? true : undefined} className={ENTER_CLASS}>
            {`+${filters.length}`}
          </Tag>
        </button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={label ?? `+${filters.length}`}
        className="flex flex-col items-start gap-2"
      >
        {filters.map((filter) => (
          <SearchFilter
            key={filter.id}
            filter={{
              ...filter,
              onRemove: () => {
                refocusInput.current = true;
                filter.onRemove();
              },
            }}
          />
        ))}
      </PopoverContent>
    </Popover>
  );
}

/** The "Clear all" text action after the search input, from the `md` breakpoint up. */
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
