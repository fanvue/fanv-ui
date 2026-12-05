import * as React from "react";
import { cn } from "@/utils/cn";
import { DropdownMenuVariantContext, ToggleOpenContext } from "../DropdownMenu/context";
import { DropdownMenuItem } from "../DropdownMenu/DropdownMenuItem";
import { ChevronRightIcon } from "../Icons/ChevronRightIcon";
import { RefreshArrowIcon } from "../Icons/RefreshArrowIcon";
import { Link } from "../Link/Link";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "../Popover/Popover";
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
  maxWidth,
}: {
  filter: TableToolbarSearchFilter;
  className?: string;
  maxWidth?: number;
}) {
  return (
    <Tag
      className={cn(maxWidth === undefined && "shrink-0", className)}
      style={maxWidth === undefined ? undefined : { maxWidth }}
      title={maxWidth === undefined ? undefined : `${filter.name} ${filter.value}`}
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
 * The input keeps at least 96px. Filters that fit show whole. The next one shows cut to the room
 * left, its text ending in an ellipsis, when that room holds the × and a few characters (a long
 * name can be cut too), and the rest count in the "+N" tag. When the room is smaller, that filter counts in "+N" too, and when not
 * even "+N" fits, nothing shows. "+N" opens a popover listing the hidden filters. The ruler's
 * `right-26` is the input's `min-w-24`, set in `TableToolbarSearch`, plus the wrapper's `gap-2`:
 * change them together.
 */
function SearchFiltersSlot({ filters, formatHiddenFilters, children }: SearchFiltersSlotProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const rulerRef = React.useRef<HTMLDivElement>(null);
  const refocusInput = React.useRef(false);
  const fitting = useFittingCount(rulerRef, filters.length);
  const nothingFits = fitting?.count === -1;
  const wholeCount = nothingFits ? 0 : Math.min(fitting?.count ?? filters.length, filters.length);
  const truncatedWidth = fitting?.truncatedWidth;
  const visibleCount = truncatedWidth === undefined ? wholeCount : wholeCount + 1;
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
          className={cn("flex min-w-0 items-center gap-2", fitting === null && "hidden md:flex")}
        >
          {filters.slice(0, visibleCount).map((filter, index) => (
            <SearchFilter
              key={filter.id}
              filter={filter}
              className={ENTER_CLASS}
              maxWidth={index === wholeCount ? truncatedWidth : undefined}
            />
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

/** A filter a person can add or change from the list under a `TableToolbarSearch`. */
export interface TableToolbarSearchFilterOption {
  /** Stable key for the option. */
  id: string;
  /** The filter's name, e.g. "Platform". */
  label: string;
  /** Its current value, shown after the name in secondary text, e.g. "Instagram +1". */
  value?: string;
  /** Called when the option is picked. The list closes first. */
  onSelect: () => void;
}

/**
 * Opens a list of filter options under a `TableToolbarSearch` field when the input is clicked or
 * tapped, or on Arrow Down, without taking focus from the input. Focus alone does not open it, so
 * focus handed back to the input, e.g. by a sheet that a row opened, leaves it closed. Typing,
 * Escape or a click on a button in the field closes it, and Arrow Down moves into it.
 * Escape and a pick return focus to the input. Spread `getInputProps(handlers)` on the input after
 * the caller's props and pass the field to `wrap`. Keep `options` defined (an empty array when
 * none apply) so the field is not remounted as options come and go; without it, `wrap` returns
 * the field alone.
 */
export function useSearchFilterOptions({
  options,
  label,
  clearLabel,
  onClear,
}: {
  options?: readonly TableToolbarSearchFilterOption[];
  label: string;
  clearLabel?: string;
  onClear?: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const listId = React.useId();
  const refocusInput = React.useRef(false);
  const focusFirstRowOnOpen = React.useRef(false);
  const rowHasFocus = React.useRef(false);
  const enabled = !!options && (options.length > 0 || (!!clearLabel && !!onClear));
  if (!enabled && open) setOpen(false);
  const focusInput = () => anchorRef.current?.querySelector("input")?.focus();

  const getInputProps = ({
    onClick,
    onKeyDown,
  }: Pick<React.InputHTMLAttributes<HTMLInputElement>, "onClick" | "onKeyDown">) =>
    enabled
      ? {
          role: "combobox",
          "aria-haspopup": "dialog" as const,
          "aria-expanded": open,
          ...(open && { "aria-controls": listId }),
          onClick: (event: React.MouseEvent<HTMLInputElement>) => {
            setOpen(true);
            onClick?.(event);
          },
          onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              if (open) listRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
              else {
                focusFirstRowOnOpen.current = true;
                setOpen(true);
              }
            }
            onKeyDown?.(event);
          },
        }
      : { onClick, onKeyDown };

  const hasClearRow = !!clearLabel && !!onClear;
  React.useLayoutEffect(() => {
    const focusWasInList = rowHasFocus.current;
    const list = listRef.current;
    if (!focusWasInList || list?.contains(document.activeElement)) return;
    rowHasFocus.current = false;
    if (!open) {
      if (document.activeElement === document.body) {
        anchorRef.current?.querySelector("input")?.focus();
      }
      return;
    }
    const firstRow =
      options?.length || hasClearRow ? list?.querySelector<HTMLButtonElement>("button") : null;
    if (firstRow) firstRow.focus();
    else anchorRef.current?.querySelector("input")?.focus();
  }, [open, options, hasClearRow]);

  const pick = (action: () => void) => {
    focusInput();
    setOpen(false);
    action();
  };

  const wrap = (field: React.ReactElement) =>
    options ? (
      <Popover open={open && enabled} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <div ref={anchorRef} className="flex w-full min-w-0">
            {field}
          </div>
        </PopoverAnchor>
        <PopoverContent
          ref={listRef}
          id={listId}
          aria-label={label}
          className="data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 flex w-(--radix-popper-anchor-width) min-w-48 flex-col p-1 data-[state=closed]:animate-out data-[state=open]:animate-in motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            if (!focusFirstRowOnOpen.current) return;
            focusFirstRowOnOpen.current = false;
            listRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
          }}
          onFocus={() => {
            rowHasFocus.current = true;
          }}
          onBlur={(event) => {
            if (event.relatedTarget && !listRef.current?.contains(event.relatedTarget)) {
              rowHasFocus.current = false;
            }
          }}
          onEscapeKeyDown={() => {
            refocusInput.current = listRef.current?.contains(document.activeElement) ?? false;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (refocusInput.current) {
              refocusInput.current = false;
              focusInput();
            }
          }}
          onInteractOutside={(event) => {
            const target = event.target;
            if (
              target instanceof Element &&
              anchorRef.current?.contains(target) &&
              !target.closest("button")
            ) {
              event.preventDefault();
            }
          }}
        >
          <ToggleOpenContext.Provider value={null}>
            <DropdownMenuVariantContext.Provider value="sheet">
              <div className="flex flex-col">
                {options.map((option, index) => (
                  <DropdownMenuItem
                    key={option.id}
                    role="button"
                    className="@container hover:bg-interaction-hover focus-visible:bg-interaction-hover focus-visible:shadow-focus-ring"
                    count={
                      option.value && (
                        <span
                          id={`${listId}-${index}-value`}
                          className="block max-w-[45cqw] truncate"
                        >
                          {option.value}
                        </span>
                      )
                    }
                    aria-labelledby={
                      option.value
                        ? `${listId}-${index}-label ${listId}-${index}-value`
                        : `${listId}-${index}-label`
                    }
                    trailingIcon={<ChevronRightIcon />}
                    onSelect={() => pick(option.onSelect)}
                  >
                    <span id={`${listId}-${index}-label`}>{option.label}</span>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuVariantContext.Provider>
          </ToggleOpenContext.Provider>
          {clearLabel && onClear && (
            <Link
              asChild
              variant="subtle"
              size="14"
              leftIcon={<RefreshArrowIcon />}
              className="mx-3 my-2 self-start"
            >
              <button type="button" onClick={() => pick(onClear)}>
                {clearLabel}
              </button>
            </Link>
          )}
        </PopoverContent>
      </Popover>
    ) : (
      field
    );

  return { getInputProps, closeOptions: () => setOpen(false), wrap };
}
