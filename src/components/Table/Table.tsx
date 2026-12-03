import * as React from "react";
import { cn } from "@/utils/cn";
import { Button, type ButtonProps } from "../Button/Button";
import { CloseIcon } from "../Icons/CloseIcon";
import { SearchIcon } from "../Icons/SearchIcon";
import { TranscationArrowIcon } from "../Icons/TranscationArrowIcon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../Tooltip/Tooltip";
import { openTableRowLink } from "./TableRowLink";
import {
  ClearSearchFilters,
  SearchFilters,
  type TableToolbarSearchFilter,
} from "./TableToolbarSearchFilters";

/**
 * Row density for body cells.
 *
 * - `"md"` (default) → 40px rows, Figma `V2 Table Cell` Default.
 * - `"condensed"` → 40px rows, Figma `V2 Table Cell` Condensed.
 * - `"comfortable"` → 48px rows, for a 32px avatar with 8px above and below.
 * - `"lg"` → 56px rows; no longer in Figma, kept for back-compat.
 *
 * A row holding a {@link TableMediaThumbnail} (above 32px) or {@link TableMediaTile} is 56px at
 * any size.
 *
 * `"default"` is the v2 numeric-token equivalent of `"md"` and is preferred
 * for new code.
 */
export type TableSize = "md" | "lg" | "condensed" | "comfortable" | "default";

export interface TableCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Row density applied to {@link TableCell} descendants: 40px rows for `md`,
   * `default` and `condensed`, 48px for `comfortable`, 56px for `lg`.
   * @default "md"
   */
  size?: TableSize;
}

const TableSizeContext = React.createContext<TableSize>("md");

function useTableSize(): TableSize {
  return React.useContext(TableSizeContext);
}

/**
 * Surface wrapper for data tables: 12px-radius container with a 0.5px
 * hairline border and no inner padding, so the header, rows and
 * {@link TableCardPagination} footer run edge to edge. Provides the size
 * context for {@link TableCell} descendants. Compose with {@link TableScrollArea}, {@link Table},
 * {@link TableHeader}, {@link TableBody}, {@link TableRow},
 * {@link TableHead}, and {@link TableCell}.
 *
 * @example
 * ```tsx
 * <TableCard>
 *   <TableScrollArea>
 *     <Table>
 *       <TableHeader>
 *         <TableRow>
 *           <TableHead>Name</TableHead>
 *         </TableRow>
 *       </TableHeader>
 *       <TableBody>
 *         <TableRow>
 *           <TableCell>Jane Doe</TableCell>
 *         </TableRow>
 *       </TableBody>
 *     </Table>
 *   </TableScrollArea>
 * </TableCard>
 * ```
 */
export const TableCard = React.forwardRef<HTMLDivElement, TableCardProps>(
  ({ className, size = "md", ...props }, ref) => {
    return (
      <TableSizeContext.Provider value={size}>
        <div
          ref={ref}
          className={cn(
            "isolate flex flex-col overflow-hidden rounded-sm border-[0.5px] border-border-primary",
            className,
          )}
          {...props}
        />
      </TableSizeContext.Provider>
    );
  },
);
TableCard.displayName = "TableCard";

export interface TableToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left slot, usually a {@link TableToolbarSearch}. */
  search?: React.ReactNode;
}

/**
 * 40px action bar above a {@link TableCard}: search on the left, every other
 * control (menus, toggles, buttons) on the right, 24px apart. On phones
 * {@link TableToolbarAction} controls go icon-only so the bar fits.
 *
 * @example
 * ```tsx
 * <TableToolbar search={<TableToolbarSearch value={q} onValueChange={setQ} placeholder="Search" clearLabel="Clear search" />}>
 *   <TableToolbarAction icon={<SettingsIcon />}>Filters</TableToolbarAction>
 *   <TableToolbarButton>Create</TableToolbarButton>
 * </TableToolbar>
 * ```
 */
export const TableToolbar = React.forwardRef<HTMLDivElement, TableToolbarProps>(
  ({ className, search, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex h-10 w-full min-w-0 items-center gap-4 rounded-sm border-[0.5px] border-border-strong bg-surface-table-row pr-2 pl-4",
          className,
        )}
        {...props}
      >
        <div className="flex min-w-24 flex-1 items-center">{search}</div>
        {children != null && (
          <div className="-mx-2 flex min-w-0 items-center gap-6 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {children}
          </div>
        )}
      </div>
    );
  },
);
TableToolbar.displayName = "TableToolbar";

export interface TableToolbarSearchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> {
  /** Current query. */
  value: string;
  /** Called with the new query, and with `""` when cleared. */
  onValueChange: (value: string) => void;
  /** Accessible name of the clear button. */
  clearLabel: string;
  /**
   * Applied filters, shown between the search icon and the input from the `md` breakpoint up. Array
   * order is the priority: the leading filters that fit are shown and the rest collapse into a "+N"
   * tag. Keep it defined (an empty array when none apply) so the input is not remounted as filters
   * come and go.
   */
  filters?: readonly TableToolbarSearchFilter[];
  /**
   * Accessible text of the "+N" tag, e.g. `(count) => \`${count} more filters\``. Pass it whenever
   * `filters` is passed, so the hidden count is announced in words. Without it the tag is read as
   * its visible text.
   */
  formatHiddenFilters?: (count: number) => string;
  /** Label of the "Clear all" action. It shows only with `onClearFilters` and an applied filter. */
  clearFiltersLabel?: string;
  /** Called when "Clear all" is pressed. It shows only with `clearFiltersLabel` and an applied filter. */
  onClearFilters?: () => void;
}

/**
 * Borderless search field for the left slot of {@link TableToolbar}:
 * 16px search icon, 12px text and a clear button once there is a query.
 *
 * Pass `filters` to show the applied filters before the input from the `md`
 * breakpoint up, each with a × button, and `onClearFilters` for a "Clear all"
 * action after it. The ones that do not fit collapse into a "+N" tag, so the
 * toolbar never grows. Keep `filters` defined (an empty array when none apply)
 * so the input is not remounted as filters come and go.
 */
export const TableToolbarSearch = React.forwardRef<HTMLInputElement, TableToolbarSearchProps>(
  (
    {
      className,
      value,
      onValueChange,
      clearLabel,
      placeholder,
      filters,
      formatHiddenFilters,
      clearFiltersLabel,
      onClearFilters,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = filters ? (props.id ?? generatedId) : props.id;
    return (
      <label
        htmlFor={filters ? inputId : undefined}
        className={cn("flex h-6 w-full min-w-0 cursor-text items-center gap-2", className)}
      >
        <SearchIcon size={16} className="shrink-0 text-icons-secondary" aria-hidden />
        <SearchFilters filters={filters} formatHiddenFilters={formatHiddenFilters}>
          <input
            ref={ref}
            id={inputId}
            type="search"
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            placeholder={placeholder}
            aria-label={props["aria-label"] ?? placeholder}
            className={cn(
              "typography-description-12px-regular min-w-0 flex-1 border-none bg-transparent p-0 text-content-primary outline-none placeholder:text-content-secondary [&::-webkit-search-cancel-button]:hidden",
              filters && "min-w-24",
            )}
            {...props}
          />
        </SearchFilters>
        {value !== "" && (
          <button
            type="button"
            aria-label={clearLabel}
            onClick={() => onValueChange("")}
            className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-icons-secondary hover:text-icons-primary"
          >
            <CloseIcon size={16} />
          </button>
        )}
        {clearFiltersLabel && onClearFilters && filters && filters.length > 0 && (
          <ClearSearchFilters label={clearFiltersLabel} onClick={onClearFilters} />
        )}
      </label>
    );
  },
);
TableToolbarSearch.displayName = "TableToolbarSearch";

export interface TableToolbarActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 16px icon after the label. @default up/down arrows, for a menu trigger showing its current value */
  icon?: React.ReactNode;
  /** Marks a toggle or filter as on: primary text on the `Interaction/Hover` fill. @default false */
  active?: boolean;
}

/**
 * Labelled control for {@link TableToolbar}: 12px label followed by a 16px
 * icon. Its 8px side padding is offset by a negative margin, so the label lines up with
 * text around it and the fill extends 8px past the label. It rests on secondary text, fills with
 * `Interaction/Hover` on hover and while `active`, and with `Neutral Alphas/100`
 * while the menu or popover it triggers is open (`data-state="open"`). Below
 * the `md` breakpoint only the icon shows, and the label stays as the
 * accessible name, so a full bar still fits a phone. Works as a plain button or
 * as a `DropdownMenuTrigger` or `PopoverTrigger` child.
 */
export const TableToolbarAction = React.forwardRef<HTMLButtonElement, TableToolbarActionProps>(
  ({ className, children, icon, active = false, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "typography-description-12px-regular -mx-2 inline-flex h-6 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xs border-none bg-transparent px-2 py-0 text-content-secondary outline-none",
          "focus-visible:shadow-focus-ring enabled:hover:bg-interaction-hover enabled:hover:text-content-primary disabled:cursor-default disabled:opacity-40",
          "data-[active]:bg-interaction-hover data-[state=open]:bg-neutral-alphas-100 data-[active]:text-content-primary data-[state=open]:text-content-primary data-[state=open]:enabled:hover:bg-neutral-alphas-100",
          className,
        )}
        data-active={active ? "" : undefined}
        {...props}
      >
        <span className="max-md:sr-only">{children}</span>
        <span
          aria-hidden
          className="inline-flex size-4 shrink-0 items-center justify-center text-icons-secondary [&>svg]:size-4"
        >
          {icon ?? <TranscationArrowIcon size={16} />}
        </span>
      </button>
    );
  },
);
TableToolbarAction.displayName = "TableToolbarAction";

export interface TableToolbarButtonProps extends Omit<ButtonProps, "size"> {}

/**
 * Call to action for {@link TableToolbar} (e.g. "Create New"): a 24px
 * {@link Button} squared to the toolbar's 8px radius with 12px semibold type,
 * so it sits 8px from the bar's edges. Elsewhere use {@link Button}.
 */
export const TableToolbarButton = React.forwardRef<HTMLButtonElement, TableToolbarButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        size="24"
        className={cn("typography-description-12px-semibold rounded-xs", className)}
        {...props}
      />
    );
  },
);
TableToolbarButton.displayName = "TableToolbarButton";

export interface TableRowButtonProps extends Omit<ButtonProps, "size"> {}

/**
 * Action inside a table row (e.g. "Copy", "View"): a 24px squared secondary
 * {@link Button} with 12px semibold type, so it fits a 40px row. Pass 16px
 * filled icons; they take the secondary icon colour.
 */
export const TableRowButton = React.forwardRef<HTMLButtonElement, TableRowButtonProps>(
  ({ className, variant = "secondary", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        size="24"
        variant={variant}
        className={cn(
          "typography-description-12px-semibold rounded-xs [&_svg]:size-4! [&_svg]:text-icons-secondary",
          className,
        )}
        {...props}
      />
    );
  },
);
TableRowButton.displayName = "TableRowButton";

export interface TableTruncatedTextProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Full text; shown whole in a tooltip whenever it does not fit. */
  children: string;
  /** Widest the text may grow, in characters, before it ends in an ellipsis. @default 25 */
  maxChars?: number;
}

/**
 * One-line text for a {@link TableCell} that ends in an ellipsis once it no
 * longer fits, either past `maxChars` or in a narrower column. The tooltip and
 * the tab stop appear only when the text is actually cut, measured on mount and
 * on every resize, so short text stays plain and out of the tab order. It
 * mounts its own {@link TooltipProvider} so it works in apps without one.
 */
export const TableTruncatedText = React.forwardRef<HTMLSpanElement, TableTruncatedTextProps>(
  ({ className, children, maxChars = 25, style, ...props }, ref) => {
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const [isTruncated, setIsTruncated] = React.useState(false);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLSpanElement);

    const measure = React.useCallback(() => {
      const element = innerRef.current;
      if (element) {
        setIsTruncated(element.scrollWidth > element.clientWidth);
      }
    }, []);

    React.useLayoutEffect(measure);

    React.useLayoutEffect(() => {
      const element = innerRef.current;
      if (!element || typeof ResizeObserver === "undefined") {
        return;
      }
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      return () => observer.disconnect();
    }, [measure]);

    const text = (
      <span
        ref={innerRef}
        className={cn("block truncate", className)}
        style={{ maxWidth: `${maxChars}ch`, ...style }}
        tabIndex={isTruncated ? 0 : undefined}
        {...props}
      >
        {children}
      </span>
    );
    if (!isTruncated) {
      return text;
    }
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{text}</TooltipTrigger>
          <TooltipContent className="max-w-xs whitespace-pre-line">{children}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
);
TableTruncatedText.displayName = "TableTruncatedText";

export interface TableScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * No longer needed in v2 — {@link TableCard} handles corner rounding via
   * its own `overflow-hidden rounded-3xl`. Accepted for back-compat.
   *
   * @deprecated v2 ignores this prop; safe to remove.
   */
  roundTop?: boolean;
  /**
   * Shows a slim horizontal scrollbar beneath the table when the content
   * overflows (Figma `V2 Scroll Bar`), with room reserved for it only while
   * the table is wider than its card. @default false
   */
  showScrollbar?: boolean;
}

/**
 * Scroll container for the table. Wide tables scroll sideways. When its
 * {@link TableCard} has a bounded height (a flex child of a full-height page,
 * or a set height), the rows scroll inside the card under a pinned header
 * and the card's footer stays in view. The area fills the card's height, so
 * in a card taller than its rows the footer sits at the bottom of the card.
 */
export const TableScrollArea = React.forwardRef<HTMLDivElement, TableScrollAreaProps>(
  ({ className, children, roundTop: _roundTop, showScrollbar = false, ...props }, ref) => {
    const scrollportRef = React.useRef<HTMLDivElement>(null);
    const [overflowsX, setOverflowsX] = React.useState(false);

    React.useLayoutEffect(() => {
      const scrollport = scrollportRef.current;
      if (!showScrollbar || !scrollport || typeof ResizeObserver === "undefined") {
        return;
      }
      const measure = () => setOverflowsX(scrollport.scrollWidth > scrollport.clientWidth);
      const resizeObserver = new ResizeObserver(measure);
      // Content can be swapped after mount (a skeleton replaced by the table),
      // so the observed elements are refreshed whenever the content changes.
      const observeContent = () => {
        resizeObserver.disconnect();
        resizeObserver.observe(scrollport);
        for (const element of [
          ...Array.from(scrollport.children),
          ...Array.from(scrollport.querySelectorAll("table")),
        ]) {
          resizeObserver.observe(element);
        }
        measure();
      };
      observeContent();
      const mutationObserver = new MutationObserver(observeContent);
      mutationObserver.observe(scrollport, { childList: true, subtree: true });
      return () => {
        mutationObserver.disconnect();
        resizeObserver.disconnect();
      };
    }, [showScrollbar]);

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex min-h-0 w-full min-w-0 flex-auto flex-col overflow-hidden",
          className,
        )}
        {...props}
      >
        <div
          ref={scrollportRef}
          data-table-scrollport=""
          className={cn(
            "min-h-0 flex-auto overflow-auto",
            showScrollbar &&
              "[scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin]",
            showScrollbar && overflowsX && "pb-3",
          )}
        >
          {children}
        </div>
      </div>
    );
  },
);
TableScrollArea.displayName = "TableScrollArea";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {}

/**
 * Semantic `<table>` element. Place inside {@link TableScrollArea}.
 */
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, ...props }, ref) => {
    return (
      <table
        ref={ref}
        className={cn(
          "w-full caption-bottom border-separate border-spacing-0 text-left",
          className,
        )}
        {...props}
      />
    );
  },
);
Table.displayName = "Table";

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

/**
 * `<thead>` wrapper. Its header cells stay pinned to the top while rows
 * scroll beneath them. Row header cells in {@link TableBody} scroll with
 * their rows.
 */
export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className, ...props }, ref) => {
    return (
      <thead
        ref={ref}
        className={cn("[&_th]:sticky [&_th]:top-0 [&_th]:z-10", className)}
        {...props}
      />
    );
  },
);
TableHeader.displayName = "TableHeader";

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

/**
 * `<tbody>` wrapper. Removes the bottom border on cells in the final row to
 * match the Figma `V2 Table Final Row` treatment.
 */
export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className, ...props }, ref) => {
    return (
      <tbody ref={ref} className={cn("[&_tr:last-child_td]:border-b-0", className)} {...props} />
    );
  },
);
TableBody.displayName = "TableBody";

export interface TableFooterProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  ({ className, ...props }, ref) => {
    return <tfoot ref={ref} className={cn(className)} {...props} />;
  },
);
TableFooter.displayName = "TableFooter";

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /**
   * Marks a body row that opens or expands into more content. The row shows a
   * pointer cursor and eases to `background-secondary` while hovered, or while
   * a control inside it has keyboard focus. The row itself is not focusable, so
   * its action must also be on a button or link inside it. With a
   * {@link TableRowLink} inside, a click anywhere on the row that is not on
   * another control opens that link.
   * @default false
   */
  interactive?: boolean;
}

/**
 * Table row. A body row holding a {@link TableMediaThumbnail} or
 * {@link TableMediaTile} grows from 40px to 56px to keep 8px around it.
 * Set `interactive` on rows that open or expand so they respond to hover.
 */
export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, interactive = false, onClick, ...props }, ref) => {
    const openingRowLink = React.useRef(false);
    return (
      <tr
        ref={ref}
        className={cn(
          "[&:has([data-table-media])>td]:h-14",
          interactive &&
            "cursor-pointer transition-colors duration-200 ease-in-out hover:bg-background-secondary has-[:focus-visible]:bg-background-secondary motion-reduce:transition-none",
          className,
        )}
        onClick={(event) => {
          if (openingRowLink.current) {
            event.stopPropagation();
            return;
          }
          onClick?.(event);
          if (interactive && !event.defaultPrevented) {
            openingRowLink.current = true;
            try {
              openTableRowLink(event);
            } finally {
              openingRowLink.current = false;
            }
          }
        }}
        {...props}
      />
    );
  },
);
TableRow.displayName = "TableRow";

/** Column layout preset for {@link TableHead}. */
export type TableHeadIntent = "default" | "checkbox" | "sort" | "leading";

const HEAD_INTENT_CLASSES: Record<TableHeadIntent, string> = {
  default: "text-left",
  checkbox: "w-px pr-0 text-left",
  sort: "text-right",
  leading: "min-w-0 w-2/5 text-left",
};

const CELL_GUTTERS = "px-5 first:pl-4 last:pr-4";

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  /** Layout preset for common column types. @default "default" */
  intent?: TableHeadIntent;
}

/**
 * Header cell: 32px tall on `surface-table-row`, 12px secondary text and a
 * 0.5px bottom rule. Columns sit at least 40px apart, with 16px against the
 * card edges.
 */
export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, intent = "default", scope = "col", ...props }, ref) => {
    return (
      <th
        ref={ref}
        scope={scope}
        className={cn(
          "typography-description-12px-regular box-border h-8 whitespace-nowrap border-border-primary border-b-[0.5px] bg-surface-table-row py-0 align-middle font-normal text-content-secondary",
          CELL_GUTTERS,
          HEAD_INTENT_CLASSES[intent],
          className,
        )}
        {...props}
      />
    );
  },
);
TableHead.displayName = "TableHead";

const CELL_MIN_HEIGHT: Record<TableSize, string> = {
  md: "h-10",
  default: "h-10",
  condensed: "h-10",
  comfortable: "h-12",
  lg: "h-14",
};

/** Bottom border and padding preset for body cells (Figma table cell component). */
export type TableCellVariant = "default" | "chip" | "pillProgress";

const CELL_VARIANT_CLASSES: Record<TableCellVariant, string> = {
  default: "border-b-[0.5px] border-border-primary py-0",
  chip: "border-b-[0.5px] border-border-primary py-0",
  pillProgress: "border-b-[0.5px] border-border-primary py-1",
};

/** Layout / typography preset for {@link TableCell} (orthogonal to {@link TableCellVariant}). */
export type TableCellIntent = "default" | "checkbox" | "stacked" | "multiline" | "sideLabel";

const CELL_INTENT_CLASSES: Record<TableCellIntent, string> = {
  default: "",
  checkbox: "w-px pr-0 text-left",
  stacked: "align-top py-2",
  multiline: "max-w-[240px]",
  sideLabel: "",
};

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** Padding preset for the cell. v2 uses identical padding across variants; values are kept for back-compat. @default "default" */
  cellVariant?: TableCellVariant;
  /** Alignment and typography preset for common cell types. @default "default" */
  intent?: TableCellIntent;
  /** Keeps the content on one line, for short values (dates, amounts, statuses). @default false */
  nowrap?: boolean;
}

/**
 * Body cell: 40px rows (56px when the parent {@link TableCard} uses
 * `size="lg"` or the row holds media), 12px type, transparent background and
 * a 0.5px rule that {@link TableBody} drops on the final row. Long text wraps
 * and the row grows; set `nowrap` on short columns to keep them on one line.
 */
export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, cellVariant = "default", intent = "default", nowrap = false, ...props }, ref) => {
    const size = useTableSize();
    const typo =
      intent === "sideLabel"
        ? "typography-description-12px-semibold"
        : "typography-description-12px-regular";
    return (
      <td
        ref={ref}
        className={cn(
          typo,
          "align-middle text-content-primary",
          nowrap && "whitespace-nowrap",
          CELL_GUTTERS,
          CELL_VARIANT_CLASSES[cellVariant],
          CELL_MIN_HEIGHT[size],
          CELL_INTENT_CLASSES[intent],
          className,
        )}
        {...props}
      />
    );
  },
);
TableCell.displayName = "TableCell";

export interface TableCellGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Horizontal group for icons, chips, and metadata inside a {@link TableCell}
 * (Figma `gap-[4px]`).
 */
export const TableCellGroup = React.forwardRef<HTMLDivElement, TableCellGroupProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn("flex items-center gap-1", className)} {...props} />;
  },
);
TableCellGroup.displayName = "TableCellGroup";

export interface TableCellContentProps {
  /** Primary line (semibold body-sm). */
  primary: React.ReactNode;
  /** Optional secondary line (regular body-sm, secondary color). */
  secondary?: React.ReactNode;
  /** Inline node rendered next to the primary line (icon, chip). */
  primaryAdornment?: React.ReactNode;
  /** Inline node rendered next to the secondary line. */
  secondaryAdornment?: React.ReactNode;
  /** Class for the outer wrapper. */
  className?: string;
}

/**
 * Two-line content slot matching Figma `V2 Table Content` — 12px primary line
 * (semibold) over an optional 12px secondary line (regular, muted), so both
 * fit a 40px row. Use inside {@link TableCell} for the common stacked-text pattern.
 */
export function TableCellContent({
  primary,
  secondary,
  primaryAdornment,
  secondaryAdornment,
  className,
}: TableCellContentProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-center gap-1">
        <span className="typography-description-12px-semibold text-content-primary">{primary}</span>
        {primaryAdornment}
      </div>
      {(secondary != null || secondaryAdornment != null) && (
        <div className="flex items-center gap-1">
          {secondary != null && (
            <span className="typography-description-12px-regular text-content-secondary">
              {secondary}
            </span>
          )}
          {secondaryAdornment}
        </div>
      )}
    </div>
  );
}
TableCellContent.displayName = "TableCellContent";

/** Pixel size of the square {@link TableMediaThumbnail}. */
export type TableMediaThumbnailSize = "48" | "40" | "32";

export interface TableMediaThumbnailProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Image URL. */
  src: string;
  /** Alt text for the image. @default "" */
  alt?: string;
  /** Applies the table's blurred-media treatment. @default false */
  blurred?: boolean;
  /** `center` uses the fixed media column width from the lg spec. @default "start" */
  align?: "start" | "center";
  /** Pixel size of the square thumbnail. At 40 or 48 its row grows to 56px; 32 fits a 40px row. @default "40" */
  size?: TableMediaThumbnailSize;
}

/**
 * Square photo that fills its frame, used inside {@link TableCell} for media
 * columns. At the 40px and 48px sizes its row grows to 56px; the 32px size
 * fits a regular 40px row.
 */
export const TableMediaThumbnail = React.forwardRef<HTMLDivElement, TableMediaThumbnailProps>(
  ({ className, src, alt = "", blurred, align = "start", size = "40", ...props }, ref) => {
    const frame = cn(
      "overflow-hidden bg-neutral-alphas-200",
      size === "48" && "size-12 rounded-sm",
      size === "40" && "size-10 rounded-xs",
      size === "32" && "size-8 rounded-xs",
    );
    return (
      <div
        ref={ref}
        data-table-media={size === "32" ? undefined : ""}
        className={cn(
          align === "center" && "flex w-16 shrink-0 justify-center",
          align === "start" && "inline-flex shrink-0",
        )}
      >
        <div className={cn(frame, blurred && "blur-[2px]", className)} {...props}>
          <img alt={alt} className="size-full object-cover" src={src} />
        </div>
      </div>
    );
  },
);
TableMediaThumbnail.displayName = "TableMediaThumbnail";

export interface TableMediaTileProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Logo or icon centred on the tile, or edge-to-edge media when `fill` is set. */
  children: React.ReactNode;
  /** Lets the child fill the tile edge to edge (e.g. a video preview) with no border or fill. @default false */
  fill?: boolean;
}

/**
 * 40px tile for a {@link TableCell}: a logo or icon (e.g. a social platform)
 * centred on `surface-table-row` with a 0.5px border, or, with `fill`, custom
 * media that fills it. Its row grows to 56px. For a plain image URL use
 * {@link TableMediaThumbnail}.
 */
export const TableMediaTile = React.forwardRef<HTMLSpanElement, TableMediaTileProps>(
  ({ className, fill = false, ...props }, ref) => {
    return (
      <span
        ref={ref}
        data-table-media=""
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xs",
          fill
            ? "[&>*]:size-full"
            : "border-[0.5px] border-border-primary bg-surface-table-row text-icons-secondary",
          className,
        )}
        {...props}
      />
    );
  },
);
TableMediaTile.displayName = "TableMediaTile";

export interface TableStatusDotProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Small status indicator dot for table cells (Figma status column).
 */
export const TableStatusDot = React.forwardRef<HTMLDivElement, TableStatusDotProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("size-2 shrink-0 rounded-full bg-info-content", className)}
        {...props}
      />
    );
  },
);
TableStatusDot.displayName = "TableStatusDot";

export interface TableProgressTrackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fill width from 0–100. @default 0 */
  value?: number;
}

/**
 * Thin progress track used with badges in table cells (Figma pill + progress).
 * Renders with `role="progressbar"` and a default `aria-label` of `"Progress"`.
 */
export const TableProgressTrack = React.forwardRef<HTMLDivElement, TableProgressTrackProps>(
  ({ className, value = 0, "aria-label": ariaLabel = "Progress", ...props }, ref) => {
    const width = Math.min(100, Math.max(0, value));
    const rounded = Math.round(width);
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={rounded}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        className={cn(
          "relative h-1 w-full overflow-hidden rounded-full bg-neutral-alphas-200",
          className,
        )}
        {...props}
      >
        <div
          className="absolute top-0 left-0 h-1 rounded-full bg-buttons-primary-default"
          style={{ width: `${width}%` }}
          aria-hidden
        />
      </div>
    );
  },
);
TableProgressTrack.displayName = "TableProgressTrack";

export interface TablePillProgressLayoutProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Vertical layout for pill label + {@link TableProgressTrack} in a cell.
 */
export const TablePillProgressLayout = React.forwardRef<
  HTMLDivElement,
  TablePillProgressLayoutProps
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex min-w-[120px] flex-col items-start gap-2", className)}
      {...props}
    />
  );
});
TablePillProgressLayout.displayName = "TablePillProgressLayout";

/** Current sort direction of a {@link TableSortLabel}. `null` means unsorted. */
export type TableSortDirection = "asc" | "desc" | null;

/** Props for the static (non-interactive) {@link TableSortLabel}, rendered as a `<span>`. */
export interface TableSortLabelProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onClick"> {
  /** The column header label. */
  children: React.ReactNode;
  /**
   * Visual indicator of the column's sort state. When set to `"asc"` or
   * `"desc"`, the label turns primary and the Arrow Sort Up / Down chevrons
   * appear next to it, the active direction highlighted. @default null
   */
  direction?: TableSortDirection;
  /** Pass a handler to render a `<button>` instead ({@link TableSortLabelButtonProps}). @default undefined */
  onClick?: undefined;
}

/** Props for the interactive {@link TableSortLabel}, rendered as a native `<button type="button">`. */
export interface TableSortLabelButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type"> {
  /** The column header label. */
  children: React.ReactNode;
  /**
   * Visual indicator of the column's sort state. When set to `"asc"` or
   * `"desc"`, the label turns primary and the Arrow Sort Up / Down chevrons
   * appear next to it, the active direction highlighted. @default null
   */
  direction?: TableSortDirection;
  /** Called when the label is activated by click, Enter, or Space. Makes the label a button. */
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

type TableSortLabelComponent = {
  (props: TableSortLabelButtonProps & React.RefAttributes<HTMLButtonElement>): React.ReactElement;
  (props: TableSortLabelProps & React.RefAttributes<HTMLSpanElement>): React.ReactElement;
  displayName?: string;
};

function isTableSortLabelButtonProps(
  props: TableSortLabelProps | TableSortLabelButtonProps,
): props is TableSortLabelButtonProps {
  return props.onClick != null;
}

function SortArrows({ direction }: { direction: "asc" | "desc" }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M5 6L8 3L11 6"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={direction === "asc" ? "stroke-current" : "stroke-icons-tertiary"}
      />
      <path
        d="M11 10L8 13L5 10"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={direction === "desc" ? "stroke-current" : "stroke-icons-tertiary"}
      />
    </svg>
  );
}

function sortLabelClasses(direction: TableSortDirection) {
  return cn("inline-flex items-center gap-1", direction != null && "text-content-primary");
}

/**
 * Sortable column label. A sorted column reads primary with the Arrow Sort
 * Up / Down chevrons; an unsorted one keeps the header colour.
 *
 * Without `onClick` it renders a static `<span>`. With `onClick` it renders a
 * native `<button type="button">` with identical visuals, so the header is
 * keyboard operable (Enter / Space) without a wrapper. Set `aria-sort`
 * (`"ascending"`, `"descending"` or `"none"`) on the parent {@link TableHead}
 * so assistive tech announces the column's sort state.
 *
 * @example
 * ```tsx
 * <TableHead aria-sort={direction === "asc" ? "ascending" : direction === "desc" ? "descending" : "none"}>
 *   <TableSortLabel direction={direction} onClick={toggleSort}>
 *     Title
 *   </TableSortLabel>
 * </TableHead>
 * ```
 */
export const TableSortLabel = React.forwardRef<
  HTMLElement,
  TableSortLabelProps | TableSortLabelButtonProps
>((props, ref) => {
  if (isTableSortLabelButtonProps(props)) {
    const { className, children, direction = null, ...buttonProps } = props;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={cn(
          sortLabelClasses(direction),
          "cursor-pointer appearance-none rounded-2xs border-0 bg-transparent p-0 text-left [font:inherit]",
          "focus-visible:shadow-focus-ring focus-visible:outline-none",
          className,
        )}
        {...buttonProps}
      >
        {children}
        {direction != null && <SortArrows direction={direction} />}
      </button>
    );
  }
  const { className, children, direction = null, ...spanProps } = props;
  return (
    <span
      ref={ref as React.Ref<HTMLSpanElement>}
      className={cn(sortLabelClasses(direction), className)}
      {...spanProps}
    >
      {children}
      {direction != null && <SortArrows direction={direction} />}
    </span>
  );
}) as TableSortLabelComponent;
TableSortLabel.displayName = "TableSortLabel";

export interface TableStackedTextProps {
  /** Primary line (semibold body). */
  title: React.ReactNode;
  /** Secondary line (caption, muted). */
  subtitle: React.ReactNode;
}

/**
 * Two-line primary + secondary text block for "cell + info" patterns.
 *
 * @deprecated Prefer {@link TableCellContent} which supports adornments and
 * matches the Figma `V2 Table Content` slot.
 */
export function TableStackedText({ title, subtitle }: TableStackedTextProps) {
  return <TableCellContent primary={title} secondary={subtitle} />;
}

TableStackedText.displayName = "TableStackedText";

export interface TableLineClampProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of lines before ellipsis. @default 2 */
  lines?: 1 | 2 | 3;
}

/**
 * Clamps child text to a fixed number of lines inside a {@link TableCell}.
 */
export const TableLineClamp = React.forwardRef<HTMLDivElement, TableLineClampProps>(
  ({ className, lines = 2, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          lines === 1 && "line-clamp-1",
          lines === 2 && "line-clamp-2",
          lines === 3 && "line-clamp-3",
          className,
        )}
        {...props}
      />
    );
  },
);
TableLineClamp.displayName = "TableLineClamp";
