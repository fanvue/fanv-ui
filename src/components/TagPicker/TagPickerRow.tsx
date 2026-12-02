import * as React from "react";
import { cn } from "../../utils/cn";
import { MoreIcon } from "../Icons/MoreIcon";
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
  createLabel: string;
  onHover: () => void;
  onChoose: () => void;
  menu?: TagPickerRowMenu;
  menuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  onMenuClosed: () => void;
}

const stopPropagation = (event: React.SyntheticEvent) => event.stopPropagation();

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

/** One option of the {@link TagPicker} list, with its ⋯ menu when the tag can be edited. */
export function TagPickerRow({
  id,
  row,
  isActive,
  isSheet,
  createLabel,
  onHover,
  onChoose,
  menu,
  menuOpen = false,
  onMenuOpenChange,
  onMenuClosed,
}: TagPickerRowProps) {
  const option = row.kind === "option" ? row.option : null;
  return (
    <div
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected="false"
      data-active={isActive || undefined}
      onPointerMove={() => {
        if (!isActive) onHover();
      }}
      onPointerDown={(event) => event.preventDefault()}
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
      className={cn(
        "group/row relative flex cursor-pointer items-center gap-2 rounded-sm ps-3 pe-1 outline-hidden",
        isSheet ? "h-10" : "h-8",
        isActive && "bg-interaction-hover",
      )}
    >
      <RowLabel row={row} createLabel={createLabel} />
      {option && menu && onMenuOpenChange && (
        <RowMenu
          option={option}
          menu={menu}
          revealOnHover={!isSheet && !isActive && !menuOpen}
          open={menuOpen}
          onOpenChange={onMenuOpenChange}
          onClosed={onMenuClosed}
        />
      )}
    </div>
  );
}
