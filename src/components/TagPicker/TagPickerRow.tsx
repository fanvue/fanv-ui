import * as React from "react";
import { cn } from "../../utils/cn";
import { capturePointer } from "../../utils/pointerCapture";
import type { ReorderActions } from "../../utils/useReorderDrag";
import { IconButton } from "../IconButton/IconButton";
import { MoreIcon } from "../Icons/MoreIcon";
import { ReorganiseIcon } from "../Icons/ReorganiseIcon";
import { Popover, PopoverAnchor, PopoverContent } from "../Popover/Popover";
import { Tag } from "../Tag/Tag";
import type { ParsedTagName } from "./parseTagName";
import type { TagPickerOption } from "./TagField";
import { TagMenu, type TagMenuHandle, type TagMenuProps } from "./TagMenu";

/** A row in the picker's list: an existing tag, or the row that creates one. */
export type TagPickerRowData =
  | { kind: "option"; option: TagPickerOption }
  | { kind: "create"; name: ParsedTagName };

/** What a row's ⋯ menu needs: its labels and callbacks, minus the tag and close handler. */
export type TagPickerRowMenu = Omit<TagMenuProps, "option" | "onClose" | "isSheet"> & {
  editLabel: string;
};

/** Props for {@link TagPickerRow}. */
interface TagPickerRowProps {
  id: string;
  row: TagPickerRowData;
  isActive: boolean;
  isSheet: boolean;
  isDragging?: boolean;
  createLabel: string;
  onHover: () => void;
  onChoose: () => void;
  showHandle: boolean;
  reordering: boolean;
  reorder?: ReorderActions;
  handleLabel?: string;
  onHandleKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  menu?: TagPickerRowMenu;
  menuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  onMenuClosed: () => void;
}

const stopPropagation = (event: React.SyntheticEvent) => event.stopPropagation();

interface RowHandleProps {
  option: TagPickerOption;
  reordering: boolean;
  isDragging: boolean;
  handleProps: React.HTMLAttributes<HTMLElement>;
  handleLabel?: string;
  handleDescribedBy?: string;
  onHandleKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

/** Pointer handlers that drive the shared reorder engine from a row's handle. */
function dragHandleProps(
  reorder: ReorderActions,
  value: string,
  rowRef: React.RefObject<HTMLDivElement | null>,
): React.HTMLAttributes<HTMLElement> {
  return {
    onPointerDown: (event) => {
      const row = rowRef.current;
      if (row === null || (event.pointerType === "mouse" && event.button !== 0)) return;
      if (!reorder.startDrag(value, event, row)) return;
      event.preventDefault();
      event.stopPropagation();
      capturePointer(event.currentTarget, event.pointerId);
    },
    onPointerMove: reorder.updateDrag,
    onPointerUp: (event) => reorder.endDrag(event.pointerId, true),
    onPointerCancel: (event) => reorder.endDrag(event.pointerId, false),
    onClick: stopPropagation,
  };
}

const HANDLE_POSITION =
  "absolute start-1 top-1/2 flex size-4 -translate-y-1/2 touch-none items-center justify-center text-icons-tertiary";

/**
 * The drag handle. On hover it is pointer only, so it is hidden from assistive technology, and it
 * only takes hits where the device can hover, so on touch a tap or swipe at the row's start picks
 * the tag or scrolls the list instead of starting an invisible drag. In reorder mode it is a named
 * button that ↑ ↓ move.
 */
function RowHandle({
  option,
  reordering,
  isDragging,
  handleProps,
  handleLabel,
  handleDescribedBy,
  onHandleKeyDown,
}: RowHandleProps) {
  if (reordering) {
    return (
      <button
        type="button"
        aria-label={handleLabel}
        aria-describedby={handleDescribedBy}
        data-reorder-handle={option.value}
        onKeyDown={onHandleKeyDown}
        className={cn(
          HANDLE_POSITION,
          "cursor-grab rounded-3xs outline-hidden focus-visible:shadow-focus-ring",
          "before:absolute before:-inset-3.5 before:content-['']",
        )}
        {...handleProps}
      >
        <ReorganiseIcon size={16} filled />
      </button>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        HANDLE_POSITION,
        "cursor-grab transition-opacity duration-150 motion-reduce:transition-none",
        "pointer-events-none [@media(hover:hover)]:pointer-events-auto",
        !isDragging && "opacity-0 group-hover/row:opacity-100",
      )}
      {...handleProps}
    >
      <ReorganiseIcon size={16} filled />
    </span>
  );
}

interface RowMenuProps {
  option: TagPickerOption;
  menu: TagPickerRowMenu;
  revealOnHover: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClosed: () => void;
}

/**
 * A row's ⋯ control and the tag menu it opens. The control is not a button: a control inside
 * `role="option"` breaks the listbox for assistive tech, and axe flags it even when hidden.
 * Keyboard and screen reader users open the same menu with → on the highlighted tag, which the
 * search input describes. Pressing it keeps focus where it is, so an open menu does not dismiss
 * itself on the way to the click that toggles it.
 */
function RowMenu({ option, menu, revealOnHover, open, onOpenChange, onClosed }: RowMenuProps) {
  const tagMenuRef = React.useRef<TagMenuHandle>(null);
  const trigger = (
    <span
      aria-hidden="true"
      onPointerDown={(event) => {
        event.stopPropagation();
        event.preventDefault();
      }}
      onClick={(event) => {
        event.stopPropagation();
        onOpenChange(!open);
      }}
      className={cn(
        "ms-auto inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs p-1 text-content-primary transition-all duration-150 ease-in-out hover:bg-buttons-tertiary-hover",
        revealOnHover && "group-hover/row:opacity-100 [@media(hover:hover)]:opacity-0",
      )}
    >
      <MoreIcon size={16} />
    </span>
  );
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverAnchor asChild>{trigger}</PopoverAnchor>
      <PopoverContent
        side="right"
        align="start"
        aria-label={menu.editLabel}
        onEscapeKeyDown={() => tagMenuRef.current?.discard()}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onClosed();
        }}
        onPointerDown={stopPropagation}
        onClick={stopPropagation}
      >
        <TagMenu
          {...menu}
          option={option}
          menuRef={tagMenuRef}
          onClose={() => onOpenChange(false)}
        />
      </PopoverContent>
    </Popover>
  );
}

function RowLabel({ row, createLabel }: { row: TagPickerRowData; createLabel: string }) {
  if (row.kind === "option") {
    return (
      <Tag variant={row.option.colour ?? "gray"} leadingIcon={row.option.emoji}>
        {row.option.label}
      </Tag>
    );
  }
  return (
    <>
      <span className="typography-body-small-14px-regular text-content-secondary">
        {createLabel}
      </span>
      <Tag leadingIcon={row.name.emoji}>{row.name.label}</Tag>
    </>
  );
}

function rowClass({
  isSheet,
  hasHandle,
  reordering,
  isDragging,
  isActive,
}: {
  isSheet: boolean;
  hasHandle: boolean;
  reordering: boolean;
  isDragging: boolean;
  isActive: boolean;
}) {
  return cn(
    "group/row relative flex items-center gap-2 rounded-sm ps-3 pe-1 outline-hidden",
    isSheet ? "h-10" : "h-8",
    hasHandle && (reordering || isDragging) && "ps-7",
    hasHandle &&
      !reordering &&
      "transition-[padding] duration-150 hover:ps-7 motion-reduce:transition-none",
    !reordering && "cursor-pointer",
    isActive && !reordering && "bg-interaction-hover",
    isDragging && "opacity-40",
  );
}

/**
 * One row of the {@link TagPicker} list: an option in the popover's listbox, or a plain list item
 * in reorder mode, where nothing can be picked. In the sheet a row is a list item holding a button
 * that picks the tag and a named ⋯ button that opens its Edit view, since a button cannot sit inside an
 * option.
 */
export function TagPickerRow({
  id,
  row,
  isActive,
  isSheet,
  isDragging = false,
  createLabel,
  onHover,
  onChoose,
  showHandle,
  reordering,
  reorder,
  handleLabel,
  onHandleKeyDown,
  menu,
  menuOpen = false,
  onMenuOpenChange,
  onMenuClosed,
}: TagPickerRowProps) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const option = row.kind === "option" ? row.option : null;
  const interactive = !reordering;
  const hasHandle = showHandle && option !== null && reorder !== undefined;
  const registerValue = hasHandle ? option.value : null;
  const registerLabel = option?.label ?? "";

  React.useLayoutEffect(() => {
    const element = rowRef.current;
    if (registerValue === null || reorder === undefined || element === null) return;
    reorder.registerItem(registerValue, { element, label: registerLabel });
    return () => reorder.registerItem(registerValue, null);
  }, [reorder, registerValue, registerLabel]);

  const asOption = interactive && !isSheet;
  const label = <RowLabel row={row} createLabel={createLabel} />;
  const content = (
    <>
      {hasHandle && (
        <RowHandle
          option={option}
          reordering={reordering}
          isDragging={isDragging}
          handleProps={dragHandleProps(reorder, option.value, rowRef)}
          handleLabel={handleLabel}
          handleDescribedBy={reorder.instructionsId}
          onHandleKeyDown={onHandleKeyDown}
        />
      )}
      {isSheet && interactive ? (
        <button
          type="button"
          onClick={onChoose}
          className="flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xs text-start outline-hidden focus-visible:shadow-focus-ring"
        >
          {label}
        </button>
      ) : (
        label
      )}
      {option && menu && onMenuOpenChange && interactive && isSheet && (
        <IconButton
          variant="tertiary"
          size="24"
          icon={<MoreIcon size={16} />}
          aria-label={menu.editLabel}
          data-edit-trigger={option.value}
          onClick={() => onMenuOpenChange(true)}
          className="shrink-0"
        />
      )}
      {option && menu && onMenuOpenChange && asOption && (
        <RowMenu
          option={option}
          menu={menu}
          revealOnHover={!isActive && !menuOpen}
          open={menuOpen}
          onOpenChange={onMenuOpenChange}
          onClosed={onMenuClosed}
        />
      )}
    </>
  );
  const rowProps = {
    ref: rowRef,
    "data-active": isActive || undefined,
    "data-reorder-value": registerValue ?? undefined,
    onPointerDown: (event: React.PointerEvent) => event.preventDefault(),
    className: rowClass({ isSheet, hasHandle, reordering, isDragging, isActive }),
  };

  if (!asOption) {
    return (
      // biome-ignore lint/a11y/useSemanticElements: rows sit in a positioned wrapper inside the list, so an <li> would not be a direct child of a <ul>
      <div
        role="listitem"
        {...rowProps}
        onPointerMove={() => {
          if (!isActive && interactive) onHover();
        }}
      >
        {content}
      </div>
    );
  }

  return (
    <div
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected={false}
      {...rowProps}
      onPointerMove={() => {
        if (!isActive) onHover();
      }}
      onClick={(event) => {
        if (event.currentTarget.contains(event.target as Node)) onChoose();
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onChoose();
        }
      }}
    >
      {content}
    </div>
  );
}
