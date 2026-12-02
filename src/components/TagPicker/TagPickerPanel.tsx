import * as React from "react";
import { cn } from "../../utils/cn";
import { type ParsedTagName, parseTagName } from "./parseTagName";
import type { TagPickerOption } from "./TagField";
import type { TagPickerLabels, TagPickerVariant } from "./TagPicker";
import { EmptyState, ListHeading, SearchBar, SheetHeader } from "./TagPickerParts";
import { TagPickerRow, type TagPickerRowData } from "./TagPickerRow";

const sameLabel = (a: string, b: string) =>
  a.localeCompare(b, undefined, { sensitivity: "accent" }) === 0;

function buildRows(
  options: TagPickerOption[],
  hidden: readonly string[],
  query: string,
  canCreate: boolean,
): TagPickerRowData[] {
  const name = parseTagName(query);
  const needle = name.label.toLocaleLowerCase();
  const matches = options.filter(
    (option) =>
      !hidden.includes(option.value) &&
      (!needle || option.label.toLocaleLowerCase().includes(needle)),
  );
  const rows: TagPickerRowData[] = matches.map((option) => ({ kind: "option", option }));
  const exists = options.some((option) => sameLabel(option.label, name.label));
  if (canCreate && name.label && !exists) rows.push({ kind: "create", name });
  return rows;
}

function scrollIntoView(element: HTMLElement | null) {
  element?.scrollIntoView?.({ block: "nearest" });
}

/** An IME is mid-composition: its keys belong to the IME, not the picker. */
function isComposing(event: React.KeyboardEvent) {
  return event.nativeEvent.isComposing || event.keyCode === 229;
}

interface TagPickerPanelProps {
  options: TagPickerOption[];
  picked: TagPickerOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  onCreate?: (name: ParsedTagName) => void;
  variant: TagPickerVariant;
  label: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  labels: TagPickerLabels;
}

export function TagPickerPanel({
  options,
  picked,
  value,
  onValueChange,
  onCreate,
  variant,
  label,
  inputRef,
  labels,
}: TagPickerPanelProps) {
  const id = React.useId();
  const listId = `${id}-list`;
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);
  const canCreate = onCreate !== undefined;
  const rows = React.useMemo(
    () => buildRows(options, value, query, canCreate),
    [options, value, query, canCreate],
  );
  const active = rows.length > 0 ? Math.min(activeIndex, rows.length - 1) : -1;
  const rowId = React.useCallback((index: number) => `${id}-row-${index}`, [id]);
  const isSheet = variant === "sheet";

  React.useEffect(() => {
    if (active >= 0) scrollIntoView(document.getElementById(rowId(active)));
  }, [active, rowId]);

  const focusInput = () => inputRef.current?.focus();

  const remove = (tagValue: string) => {
    onValueChange(value.filter((v) => v !== tagValue));
    setSelectedTag(null);
    focusInput();
  };

  const choose = (row: TagPickerRowData) => {
    if (row.kind === "create") onCreate?.(row.name);
    else onValueChange([...value, row.option.value]);
    setQuery("");
    setActiveIndex(0);
    setSelectedTag(null);
    focusInput();
  };

  const selectOrRemoveLast = () => {
    const last = picked.at(-1);
    if (!last) return;
    if (selectedTag === last.value) remove(last.value);
    else setSelectedTag(last.value);
  };

  const moveActive = (step: number) => {
    if (rows.length > 0) setActiveIndex((active + step + rows.length) % rows.length);
  };

  const keyActions: Record<string, () => void> = {
    ArrowDown: () => moveActive(1),
    ArrowUp: () => moveActive(-1),
    Enter: () => {
      const row = rows[active];
      if (row) choose(row);
    },
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return;
    if (event.key === "Backspace" && query === "" && picked.length > 0) {
      if (event.repeat) return;
      event.preventDefault();
      selectOrRemoveLast();
      return;
    }
    if (selectedTag !== null) setSelectedTag(null);
    const action = keyActions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    <div className="flex min-h-0 flex-col">
      {isSheet && <SheetHeader title={label} closeLabel={labels.closeLabel} />}
      <SearchBar
        isSheet={isSheet}
        picked={picked}
        selectedTag={selectedTag}
        labels={labels}
        onRemove={remove}
        inputProps={{
          ref: inputRef,
          "aria-label": label,
          "aria-controls": listId,
          "aria-activedescendant": active >= 0 ? rowId(active) : undefined,
          value: query,
          onChange: (event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setSelectedTag(null);
          },
          onKeyDown,
        }}
      />
      <hr className="h-px shrink-0 border-0 bg-neutral-alphas-200" />
      <div
        id={listId}
        role="listbox"
        aria-label={labels.listLabel}
        aria-multiselectable="true"
        className={cn("min-h-0 overflow-y-auto", isSheet ? "p-4" : "p-2")}
      >
        <ListHeading show={rows.some((row) => row.kind === "option")} label={labels.listLabel} />
        {rows.map((row, index) => (
          <TagPickerRow
            key={row.kind === "option" ? `option-${row.option.value}` : "create"}
            id={rowId(index)}
            row={row}
            isActive={index === active}
            isSheet={isSheet}
            createLabel={labels.createLabel}
            onHover={() => setActiveIndex(index)}
            onChoose={() => choose(row)}
          />
        ))}
      </div>
      <EmptyState show={rows.length === 0} isSheet={isSheet} label={labels.emptyLabel} />
    </div>
  );
}
