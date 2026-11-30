import { cn } from "../../utils/cn";
import { Tag } from "../Tag/Tag";
import type { ParsedTagName } from "./parseTagName";
import type { TagPickerOption } from "./TagField";

/** A row in the picker's list: an existing tag, or the row that creates one. */
export type TagPickerRowData =
  | { kind: "option"; option: TagPickerOption }
  | { kind: "create"; name: ParsedTagName };

/** Props for {@link TagPickerRow}. */
interface TagPickerRowProps {
  id: string;
  row: TagPickerRowData;
  isActive: boolean;
  isSheet: boolean;
  createLabel: string;
  onHover: () => void;
  onChoose: () => void;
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

/** One option of the {@link TagPicker} list. */
export function TagPickerRow({
  id,
  row,
  isActive,
  isSheet,
  createLabel,
  onHover,
  onChoose,
}: TagPickerRowProps) {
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
      onClick={onChoose}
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
    </div>
  );
}
