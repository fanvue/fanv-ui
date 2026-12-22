import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import type { TagPickerOption } from "./TagField";
import { TagPicker } from "./TagPicker";
import {
  editButton,
  input,
  mockRect,
  OPTIONS,
  openPicker,
  options,
  reorderRows,
} from "./TagPicker.testUtils";

describe("TagPicker reordering", () => {
  it("shows no drag handles and no reorder action without onReorder", async () => {
    await openPicker();
    expect(options()).toHaveLength(4);
    expect(reorderRows()).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Tag options" })).not.toBeInTheDocument();
  });

  async function startReorder(onReorder = vi.fn()) {
    function Ordered() {
      const [order, setOrder] = React.useState(OPTIONS);
      const [value, setValue] = React.useState<string[]>(["whale"]);
      return (
        <TagPicker
          label="Tags"
          options={order}
          value={value}
          onValueChange={setValue}
          onReorder={(next) => {
            onReorder(next);
            setOrder(next.map((v) => OPTIONS.find((o) => o.value === v) as TagPickerOption));
          }}
        />
      );
    }
    const user = userEvent.setup();
    render(<Ordered />);
    await user.click(screen.getByRole("button", { name: /^Tags/ }));
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    await user.click(await screen.findByRole("menuitem", { name: "Reorder tags" }));
    return { user, onReorder };
  }

  it("nudges every row to show its handle in reorder mode", async () => {
    await startReorder();
    for (const row of reorderRows()) expect(row).toHaveClass("ps-7");
    expect(reorderRows()).toHaveLength(4);
  });

  it("offers no reorder action with fewer than two tags", async () => {
    await openPicker({ options: OPTIONS.slice(0, 2), onReorder: vi.fn() });
    expect(screen.getByRole("button", { name: "Tag options" })).toBeInTheDocument();
    cleanup();
    await openPicker({ options: OPTIONS.slice(0, 1), onReorder: vi.fn() });
    expect(options()).toHaveLength(1);
    expect(screen.queryByRole("button", { name: "Tag options" })).not.toBeInTheDocument();
  });

  it("leaves reorder mode when the parent closes the picker", async () => {
    const user = userEvent.setup();
    const props = { label: "Tags", options: OPTIONS, value: [], onValueChange: vi.fn() };
    const { rerender } = render(<TagPicker {...props} open onReorder={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    await user.click(await screen.findByRole("menuitem", { name: "Reorder tags" }));
    expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
    rerender(<TagPicker {...props} open={false} onReorder={vi.fn()} />);
    expect(screen.queryByRole("button", { name: "Done" })).not.toBeInTheDocument();
    rerender(<TagPicker {...props} open onReorder={vi.fn()} />);
    expect(input()).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Done" })).not.toBeInTheDocument();
  });

  it("moves focus to the first handle when reorder mode starts", async () => {
    await startReorder();
    await vi.waitFor(() =>
      expect(screen.getByRole("button", { name: "Move Whale" })).toHaveFocus(),
    );
  });

  it("switches to reorder mode with a handle per tag", async () => {
    await startReorder();
    expect(screen.getByText("Drag tags or use the arrow keys to reorder")).toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Move Whale" })).toHaveAccessibleDescription(
      "Press the up and down arrow keys to move this tag.",
    );
  });

  it("moves a tag with the arrow keys and announces its position", async () => {
    const { user, onReorder } = await startReorder();
    screen.getByRole("button", { name: "Move Whale" }).focus();
    await user.keyboard("{ArrowDown}");
    expect(onReorder).toHaveBeenCalledWith(["top", "whale", "owl", "tipper"]);
    expect(screen.getByText("Whale, position 2 of 4")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Move Whale" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(onReorder).toHaveBeenLastCalledWith(["top", "owl", "whale", "tipper"]);
  });

  it("scrolls a tag moved with the arrow keys into view", async () => {
    const scroll = vi.fn();
    HTMLElement.prototype.scrollIntoView = scroll;
    try {
      const { user } = await startReorder();
      const handle = screen.getByRole("button", { name: "Move Whale" });
      handle.focus();
      scroll.mockClear();
      await user.keyboard("{ArrowDown}");
      await vi.waitFor(() => expect(scroll).toHaveBeenCalledWith({ block: "nearest" }));
      expect(scroll.mock.contexts).toContain(handle);
    } finally {
      delete (HTMLElement.prototype as Partial<HTMLElement>).scrollIntoView;
    }
  });

  it("does not move past the ends", async () => {
    const { user, onReorder } = await startReorder();
    screen.getByRole("button", { name: "Move Whale" }).focus();
    await user.keyboard("{ArrowUp}");
    expect(onReorder).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Move Whale" })).toHaveFocus();
  });

  it("lists picked tags too and does not pick a tag when its row is clicked", async () => {
    const { user } = await startReorder();
    expect(reorderRows()).toHaveLength(4);
    await user.click(reorderRows()[1] as HTMLElement);
    expect(reorderRows()).toHaveLength(4);
    expect(screen.getByRole("button", { name: /^Tags/ })).toHaveTextContent("Whale");
    expect(screen.getByRole("button", { name: /^Tags/ })).not.toHaveTextContent("Top spender");
  });

  it("leaves reorder mode with Done", async () => {
    const { user } = await startReorder();
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(input()).toBeInTheDocument();
    expect(
      screen.queryByText("Drag tags or use the arrow keys to reorder"),
    ).not.toBeInTheDocument();
  });

  it("leaves reorder mode on the first Escape and closes the picker on the second", async () => {
    const { user } = await startReorder();
    await vi.waitFor(() =>
      expect(screen.getByRole("button", { name: "Move Whale" })).toHaveFocus(),
    );
    await user.keyboard("{Escape}");
    expect(
      screen.queryByText("Drag tags or use the arrow keys to reorder"),
    ).not.toBeInTheDocument();
    expect(input()).toBeInTheDocument();
    await vi.waitFor(() => expect(input()).toHaveFocus());
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Tags/ })).toBeInTheDocument();
  });

  function layoutRows() {
    const rows = reorderRows();
    mockRect(rows[0]?.parentElement as HTMLElement, 0, 200);
    for (const [index, row] of rows.entries()) mockRect(row, index * 32);
    return rows;
  }

  it("lifts a floating copy and shows the drop line without moving the list", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const handle = layoutRows()[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 60 });
    expect(document.querySelector("[data-reorder-ghost]")).toHaveTextContent("Whale");
    expect(document.querySelector("[data-reorder-indicator]")).toHaveStyle({ top: "64px" });
    expect(options().map((o) => o.textContent)).toEqual([
      "🐳Whale",
      "💎Top spender",
      "Night owl",
      "💰Big tipper",
    ]);
    expect(onReorder).not.toHaveBeenCalled();
  });

  it("moves the tag to the drop line on release and clears the drag", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const handle = layoutRows()[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 60 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 60 });
    expect(onReorder).toHaveBeenCalledWith(["top", "whale", "owl", "tipper"]);
    expect(document.querySelector("[data-reorder-ghost]")).not.toBeInTheDocument();
    expect(document.querySelector("[data-reorder-indicator]")).not.toBeInTheDocument();
  });

  it("moves the last tag to the top", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const handle = layoutRows()[3]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 110 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 4 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 4 });
    expect(onReorder).toHaveBeenCalledWith(["tipper", "whale", "top", "owl"]);
  });

  it("moves the first tag to the bottom", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const handle = layoutRows()[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 124 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 124 });
    expect(onReorder).toHaveBeenCalledWith(["top", "owl", "tipper", "whale"]);
  });

  it("does not reorder when dropped back where it started", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const handle = layoutRows()[1]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 40 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 50 });
    expect(document.querySelector("[data-reorder-ghost]")).toHaveTextContent("Top spender");
    expect(document.querySelector("[data-reorder-indicator]")).not.toBeInTheDocument();
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 50 });
    expect(onReorder).not.toHaveBeenCalled();
  });

  it("keeps hidden picked tags in place when reordering the rest", async () => {
    const onReorder = vi.fn();
    await openPicker({ initial: ["top"], onReorder });
    const rows = layoutRows();
    expect(rows.map((row) => row.textContent)).toEqual(["🐳Whale", "Night owl", "💰Big tipper"]);
    const handle = rows[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 60 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 60 });
    expect(onReorder).toHaveBeenCalledWith(["top", "owl", "whale", "tipper"]);
  });

  it("does not pick the tag when its handle is pressed without dragging", async () => {
    const onReorder = vi.fn();
    const onValueChange = vi.fn();
    await openPicker({ onReorder, onValueChange });
    const rows = reorderRows();
    expect(rows).toHaveLength(4);
    const handle = rows[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 10 });
    fireEvent.click(handle);
    expect(onReorder).not.toHaveBeenCalled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("hides the handles while searching", async () => {
    const user = await openPicker({ onReorder: vi.fn() });
    expect(reorderRows()).toHaveLength(4);
    await user.keyboard("wh");
    expect(options()).toHaveLength(1);
    expect(reorderRows()).toHaveLength(0);
  });
});

describe("TagPicker reordering accessibility", () => {
  const ALL = { onRename: vi.fn(), onColourChange: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() };

  it("has no violations in the popover list, with ⋯ and handles on every row", async () => {
    await openPicker({ ...ALL, initial: ["whale"] });
    expect(editButton("Top spender")).toBeInTheDocument();
    expect(reorderRows()).toHaveLength(3);
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("has no violations in reorder mode, where the tags are a plain list", async () => {
    const user = await openPicker({ ...ALL, initial: ["whale"] });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    await user.click(await screen.findByRole("menuitem", { name: "Reorder tags" }));
    expect(screen.getByRole("list", { name: "Reorder tags" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Move / })).toHaveLength(4);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});

describe("TagPicker drag", () => {
  it("cancels a drag with Escape without reordering or closing the picker", async () => {
    const onReorder = vi.fn();
    await openPicker({ onReorder });
    const rows = reorderRows();
    mockRect(rows[0]?.parentElement as HTMLElement, 0, 200);
    for (const [index, row] of rows.entries()) mockRect(row, index * 32);
    const handle = rows[0]?.firstElementChild as HTMLElement;
    fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientY: 10 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientY: 100 });
    expect(document.querySelector("[data-reorder-ghost]")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.querySelector("[data-reorder-ghost]")).not.toBeInTheDocument();
    fireEvent.pointerUp(handle, { pointerId: 1, clientY: 100 });
    expect(onReorder).not.toHaveBeenCalled();
    expect(input()).toBeInTheDocument();
  });
});
