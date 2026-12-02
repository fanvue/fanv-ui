import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  editButton,
  input,
  mockRect,
  openPicker,
  options,
  reorderRows,
} from "./TagPicker.testUtils";

describe("TagPicker reordering", () => {
  it("shows no drag handles without onReorder", async () => {
    await openPicker();
    expect(options()).toHaveLength(4);
    expect(reorderRows()).toHaveLength(0);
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

describe("TagPicker drag accessibility", () => {
  const ALL = { onRename: vi.fn(), onColourChange: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() };

  it("has no violations in the popover list, with ⋯ and handles on every row", async () => {
    await openPicker({ ...ALL, initial: ["whale"] });
    expect(editButton("Top spender")).toBeInTheDocument();
    expect(reorderRows()).toHaveLength(3);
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
