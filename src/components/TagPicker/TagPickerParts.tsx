import type * as React from "react";
import { cn } from "../../utils/cn";
import { ReorderGhost } from "../../utils/reorderParts";
import type { ReorderActions, ReorderLifted } from "../../utils/useReorderDrag";
import { DrawerHeader, DrawerTitle } from "../Drawer/Drawer";
import { ReorganiseIcon } from "../Icons/ReorganiseIcon";
import { Tag } from "../Tag/Tag";
import type { TagPickerOption } from "./TagField";
import type { TagPickerLabels } from "./TagPicker";

/** The frosted copy of a lifted tag. The reorder engine moves it with a transform. */
export function DragGhost({
  lifted,
  option,
  registerGhost,
  isSheet,
}: {
  lifted: ReorderLifted | null;
  option: TagPickerOption | undefined;
  registerGhost: ReorderActions["registerGhost"];
  isSheet: boolean;
}) {
  if (!lifted || !option) return null;
  return (
    <ReorderGhost
      lifted={lifted}
      registerGhost={registerGhost}
      className={cn("relative flex items-center ps-7 pe-6", isSheet ? "h-10" : "h-8")}
    >
      <ReorganiseIcon
        size={16}
        filled
        className="absolute start-1 top-1/2 -translate-y-1/2 text-icons-tertiary"
      />
      <Tag variant={option.colour ?? "gray"} leadingIcon={option.emoji}>
        {option.label}
      </Tag>
    </ReorderGhost>
  );
}

export function SheetHeader({ title, closeLabel }: { title: string; closeLabel: string }) {
  return (
    <DrawerHeader closeLabel={closeLabel} className="pb-0">
      <DrawerTitle className="typography-body-default-16px-regular px-3">{title}</DrawerTitle>
    </DrawerHeader>
  );
}

interface SearchBarProps {
  isSheet: boolean;
  picked: TagPickerOption[];
  selectedTag: string | null;
  labels: TagPickerLabels;
  onRemove: (value: string) => void;
  inputProps: React.InputHTMLAttributes<HTMLInputElement> & {
    ref: React.RefObject<HTMLInputElement | null>;
  };
}

export function SearchBar({
  isSheet,
  picked,
  selectedTag,
  labels,
  onRemove,
  inputProps,
}: SearchBarProps) {
  const { ref, ...rest } = inputProps;
  return (
    <div className={cn("flex items-start gap-1 py-2", isSheet ? "ps-7 pe-4" : "ps-5 pe-2")}>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
        {picked.map((option) => (
          <Tag
            key={option.value}
            variant={option.colour ?? "gray"}
            leadingIcon={option.emoji}
            selected={selectedTag === option.value}
            onRemove={() => onRemove(option.value)}
            removeLabel={labels.getRemoveLabel(option)}
            removeTarget="tag"
          >
            {option.label}
          </Tag>
        ))}
        <input
          ref={ref}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={picked.length === 0 ? labels.searchPlaceholder : undefined}
          className="typography-body-small-14px-regular h-6 min-w-8 flex-1 bg-transparent text-content-primary outline-hidden placeholder:text-content-tertiary"
          {...rest}
        />
      </div>
    </div>
  );
}

/** The heading above the options. Presentation only: the listbox is named by `aria-label`. */
export function ListHeading({ show, label }: { show: boolean; label: string }) {
  if (!show) return null;
  return (
    <div
      role="presentation"
      className="typography-description-12px-regular px-3 pt-2 pb-2 text-content-secondary"
    >
      {label}
    </div>
  );
}

/** Shown when no tag matches and there is nothing to create. */
export function EmptyState({
  show,
  isSheet,
  label,
}: {
  show: boolean;
  isSheet: boolean;
  label: string;
}) {
  if (!show) return null;
  return (
    <output
      className={cn(
        "typography-body-small-14px-regular px-5 pb-3 text-content-tertiary",
        isSheet && "px-7 pb-5",
      )}
    >
      {label}
    </output>
  );
}
