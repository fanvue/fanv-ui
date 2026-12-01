import * as React from "react";
import { cn } from "../../utils/cn";
import { ReorderDropIndicator } from "../../utils/reorderParts";
import { type ReorderDetail, useReorderDrag } from "../../utils/useReorderDrag";
import { MorphPanel } from "../MorphPanel/MorphPanel";
import type { TagVariant } from "../Tag/Tag";
import { type ParsedTagName, parseTagName } from "./parseTagName";
import { placeValue } from "./placeValue";
import type { TagPickerOption } from "./TagField";
import type { TagMenuHandle } from "./TagMenu";
import type { TagPickerLabels, TagPickerVariant } from "./TagPicker";
import {
  DragGhost,
  EmptyState,
  ListHeading,
  PanelInstructions,
  PickerActions,
  ReorderBar,
  SearchBar,
  SheetDone,
  SheetHeader,
  SheetSubView,
  sheetView,
} from "./TagPickerParts";
import { TagPickerRow, type TagPickerRowData, type TagPickerRowMenu } from "./TagPickerRow";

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

interface TagPickerPanelProps {
  options: TagPickerOption[];
  picked: TagPickerOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  onCreate?: (name: ParsedTagName) => void;
  onRename?: (value: string, name: ParsedTagName) => void;
  onColourChange?: (value: string, colour: TagVariant) => void;
  onDelete?: (value: string) => void;
  onReorder?: (order: string[]) => void;
  variant: TagPickerVariant;
  label: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  labels: TagPickerLabels;
  navRef: React.Ref<TagPickerPanelHandle>;
}

/** Lets the picker step the panel back a level on Escape before it closes. */
export interface TagPickerPanelHandle {
  /**
   * Leaves the sheet's sub-view, or else reorder mode. Returns false when there is nowhere to go
   * back to, so Escape closes the picker. `discard` drops a rename typed in the Edit view.
   */
  back: (options?: { discard?: boolean }) => boolean;
}

const NO_VALUES: readonly string[] = [];

/** Navigation depth: the tags, then Tag options or a tag's Edit view, then reorder mode. */
function viewStep(showingSubView: boolean, reordering: boolean) {
  if (showingSubView) return 1;
  return reordering ? 2 : 0;
}

/** The ⋯ that opened a sheet sub-view, so Back can return focus to it. */
function openerSelector(menuFor: string | null) {
  return menuFor === null
    ? "[data-tag-options-trigger]"
    : `[data-edit-trigger="${CSS.escape(menuFor)}"]`;
}

/** Handles show while not searching: on hover on desktop, and only in reorder mode in the sheet. */
function handlesVisible(canReorder: boolean, query: string, reordering: boolean, isSheet: boolean) {
  return canReorder && query === "" && (reordering || !isSheet);
}

/** An IME is mid-composition: its keys belong to the IME, not the picker. */
function isComposing(event: React.KeyboardEvent) {
  return event.nativeEvent.isComposing || event.keyCode === 229;
}

const ARROW_STEPS: Partial<Record<string, number>> = { ArrowUp: -1, ArrowDown: 1 };

function useRows(
  options: TagPickerOption[],
  value: string[],
  query: string,
  canCreate: boolean,
  reordering: boolean,
) {
  return React.useMemo(
    () =>
      reordering
        ? buildRows(options, NO_VALUES, "", false)
        : buildRows(options, value, query, canCreate),
    [options, value, query, canCreate, reordering],
  );
}

/**
 * The tags are a multi-select listbox in the popover. In the sheet, and in reorder mode, they are a
 * plain list: a sheet row holds two buttons, and a button cannot sit inside an option.
 */
function listRoleProps(reordering: boolean, isSheet: boolean, labels: TagPickerLabels) {
  if (reordering) return { role: "list", "aria-label": labels.reorderLabel };
  return isSheet
    ? { role: "list", "aria-label": labels.listLabel }
    : { role: "listbox", "aria-label": labels.listLabel, "aria-multiselectable": true };
}

/** The shared reorder engine over the visible tag rows, committing the full order. */
function usePanelReorder(
  options: TagPickerOption[],
  rows: TagPickerRowData[],
  showHandles: boolean,
  onReorder: ((order: string[]) => void) | undefined,
  labels: TagPickerLabels,
) {
  const dragValues = React.useMemo(
    () =>
      showHandles ? rows.flatMap((row) => (row.kind === "option" ? [row.option.value] : [])) : [],
    [rows, showHandles],
  );
  return useReorderDrag({
    values: dragValues,
    onReorder: (next, { value: moved, to }: ReorderDetail) => {
      const order = options.map((option) => option.value);
      onReorder?.(placeValue(order, moved, next[to + 1], next[to - 1]));
    },
    getAnnouncement: ({ value: moved, to, total }) => {
      const option = options.find((candidate) => candidate.value === moved);
      return option ? labels.getMoveAnnouncement({ option, position: to + 1, total }) : "";
    },
  });
}

export function TagPickerPanel({
  options,
  picked,
  value,
  onValueChange,
  onCreate,
  onRename,
  onColourChange,
  onDelete,
  onReorder,
  variant,
  label,
  inputRef,
  labels,
  navRef,
}: TagPickerPanelProps) {
  const id = React.useId();
  const listId = `${id}-list`;
  const listRef = React.useRef<HTMLDivElement>(null);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);
  const [menuFor, setMenuFor] = React.useState<string | null>(null);
  const [showOptions, setShowOptions] = React.useState(false);
  const [reordering, setReordering] = React.useState(false);
  const tagMenuRef = React.useRef<TagMenuHandle>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const returnFocusTo = React.useRef<string | null>(null);
  const menuForRef = React.useRef<string | null>(null);
  const rows = useRows(options, value, query, onCreate !== undefined, reordering);
  const active = rows.length > 0 ? Math.min(activeIndex, rows.length - 1) : -1;
  const rowId = React.useCallback((index: number) => `${id}-row-${index}`, [id]);
  const isSheet = variant === "sheet";
  const canEdit = [onRename, onColourChange, onDelete].some((callback) => callback !== undefined);
  const editHintId = canEdit && !isSheet ? `${id}-edit-instructions` : undefined;
  const showHandles = handlesVisible(onReorder !== undefined, query, reordering, isSheet);
  const optionOf = (tagValue: string | undefined) =>
    options.find((option) => option.value === tagValue);
  const reorder = usePanelReorder(options, rows, showHandles, onReorder, labels);

  React.useEffect(() => {
    if (active >= 0 && !reordering && !isSheet) {
      scrollIntoView(document.getElementById(rowId(active)));
    }
  }, [active, rowId, reordering, isSheet]);

  const focusInput = () => inputRef.current?.focus();

  const openMenu = (tagValue: string | null) => {
    menuForRef.current = tagValue;
    setMenuFor(tagValue);
  };

  const onMenuClosed = () => {
    if (menuForRef.current === null) focusInput();
  };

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

  const openMenuFromKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const row = rows[active];
    const input = event.currentTarget;
    const forwardKey =
      input.closest("[dir]")?.getAttribute("dir") === "rtl" ? "ArrowLeft" : "ArrowRight";
    if (
      !canEdit ||
      row?.kind !== "option" ||
      event.key !== forwardKey ||
      event.shiftKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      input.selectionStart !== query.length
    )
      return false;
    openMenu(row.option.value);
    return true;
  };

  const keyActions: Record<string, (event: React.KeyboardEvent<HTMLInputElement>) => boolean> = {
    ArrowDown: () => {
      moveActive(1);
      return true;
    },
    ArrowUp: () => {
      moveActive(-1);
      return true;
    },
    Enter: () => {
      const row = rows[active];
      if (row) choose(row);
      return true;
    },
    ArrowRight: openMenuFromKey,
    ArrowLeft: openMenuFromKey,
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
    if (!isSheet && keyActions[event.key]?.(event)) event.preventDefault();
  };

  const tagMenu = (option: TagPickerOption): TagPickerRowMenu => ({
    editLabel: labels.getEditLabel(option),
    renameLabel: labels.renameLabel,
    deleteLabel: labels.deleteLabel,
    coloursLabel: labels.coloursLabel,
    colourNames: labels.colourNames,
    onRename: onRename && ((name) => onRename(option.value, name)),
    onColourChange: onColourChange && ((colour) => onColourChange(option.value, colour)),
    onDelete: onDelete && (() => onDelete(option.value)),
  });

  const optionRowProps = (option: TagPickerOption) => ({
    isDragging: reorder.lifted?.value === option.value,
    reorder: onReorder ? reorder.actions : undefined,
    handleLabel: labels.getMoveLabel(option),
    onHandleKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => {
      const step = ARROW_STEPS[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const handle = event.currentTarget;
      reorder.actions.moveItem(option.value, step);
      requestAnimationFrame(() => scrollIntoView(handle));
    },
    menu: canEdit ? tagMenu(option) : undefined,
    menuOpen: menuFor === option.value,
    onMenuOpenChange: (open: boolean) => openMenu(open ? option.value : null),
  });

  const finishReorder = () => {
    setReordering(false);
    requestAnimationFrame(focusInput);
  };

  const startReorder = () => {
    setQuery("");
    setReordering(true);
    window.setTimeout(() => {
      listRef.current?.querySelector<HTMLElement>("[data-reorder-handle]")?.focus();
    });
  };

  const actions = (
    <PickerActions
      show={onReorder !== undefined && options.length > 1 && !reordering}
      labels={labels}
      isSheet={isSheet}
      onReorderMode={startReorder}
      onOpenOptions={() => setShowOptions(true)}
    />
  );

  const view = sheetView(isSheet, options, menuFor, showOptions);
  const step = viewStep(view !== null, reordering);

  const goBack = () => {
    returnFocusTo.current = openerSelector(menuFor);
    openMenu(null);
    setShowOptions(false);
  };

  React.useImperativeHandle(navRef, () => ({
    back: ({ discard = false } = {}) => {
      if (view) {
        if (discard) tagMenuRef.current?.discard();
        goBack();
        return true;
      }
      if (reordering) {
        finishReorder();
        return true;
      }
      return false;
    },
  }));

  React.useLayoutEffect(() => {
    if (view !== null || returnFocusTo.current === null) return;
    panelRef.current?.querySelector<HTMLElement>(returnFocusTo.current)?.focus();
    returnFocusTo.current = null;
  });

  if (view) {
    return (
      <MorphPanel ref={panelRef} step={step}>
        <SheetSubView
          view={view}
          labels={labels}
          getMenu={tagMenu}
          menuRef={tagMenuRef}
          onBack={goBack}
          onReorder={() => {
            setShowOptions(false);
            startReorder();
          }}
        />
      </MorphPanel>
    );
  }

  const content = (
    <>
      {isSheet && (
        <SheetHeader
          title={reordering ? labels.reorderLabel : label}
          closeLabel={labels.closeLabel}
          actions={actions}
        />
      )}
      {reordering ? (
        <ReorderBar isSheet={isSheet} labels={labels} onDone={finishReorder} />
      ) : (
        <SearchBar
          isSheet={isSheet}
          picked={picked}
          selectedTag={selectedTag}
          labels={labels}
          onRemove={remove}
          actions={actions}
          inputProps={{
            ref: inputRef,
            "aria-label": label,
            ...(!isSheet && {
              role: "combobox",
              "aria-expanded": true,
              "aria-autocomplete": "list",
              "aria-controls": listId,
              "aria-activedescendant": active >= 0 ? rowId(active) : undefined,
            }),
            "aria-describedby": editHintId,
            value: query,
            onChange: (event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setSelectedTag(null);
            },
            onKeyDown,
          }}
        />
      )}
      <hr className="h-px shrink-0 border-0 bg-neutral-alphas-200" />
      <div
        ref={listRef}
        id={listId}
        {...listRoleProps(reordering, isSheet, labels)}
        className={cn("min-h-0 overflow-y-auto", isSheet ? "p-4" : "p-2")}
      >
        <ListHeading
          show={!reordering && rows.some((row) => row.kind === "option")}
          label={labels.listLabel}
        />
        <div ref={reorder.groupRef} className="relative">
          {rows.map((row, index) => (
            <TagPickerRow
              key={row.kind === "option" ? `option-${row.option.value}` : "create"}
              id={rowId(index)}
              row={row}
              isActive={!isSheet && index === active}
              {...(row.kind === "option" && optionRowProps(row.option))}
              isSheet={isSheet}
              createLabel={labels.createLabel}
              onHover={() => setActiveIndex(index)}
              onChoose={() => choose(row)}
              showHandle={showHandles}
              reordering={reordering}
              onMenuClosed={onMenuClosed}
            />
          ))}
          <ReorderDropIndicator top={reorder.indicatorTop} />
        </div>
      </div>
      <EmptyState show={rows.length === 0} isSheet={isSheet} label={labels.emptyLabel} />
      <SheetDone show={isSheet && reordering} labels={labels} onDone={finishReorder} />
      <DragGhost
        lifted={reorder.lifted}
        option={optionOf(reorder.lifted?.value)}
        registerGhost={reorder.actions.registerGhost}
        isSheet={isSheet}
      />
      <PanelInstructions
        labels={labels}
        editInstructionsId={editHintId}
        moveInstructionsId={reorder.actions.instructionsId}
        reordering={reordering}
        canReorder={onReorder !== undefined}
        announcement={reorder.announcement}
      />
    </>
  );

  if (isSheet) {
    return (
      <MorphPanel ref={panelRef} step={step}>
        {content}
      </MorphPanel>
    );
  }
  return <div className="flex min-h-0 flex-col">{content}</div>;
}
