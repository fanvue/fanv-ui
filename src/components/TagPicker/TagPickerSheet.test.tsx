import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { openPicker, sheetSearch, tagList } from "./TagPicker.testUtils";

const ALL = { onRename: vi.fn(), onColourChange: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() };

describe("TagPicker on mobile", () => {
  it("gives every listed tag a named Edit button", async () => {
    await openPicker({ ...ALL, variant: "sheet", initial: ["whale"] });
    const list = screen.getByRole("list", { name: "Select a tag or create one" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    for (const tag of ["Top spender", "Night owl", "Big tipper"]) {
      expect(within(list).getByRole("button", { name: new RegExp(`^\\S*${tag}$`) })).toBeVisible();
      expect(within(list).getByRole("button", { name: `Edit ${tag}` })).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: "Edit Whale" })).not.toBeInTheDocument();
  });

  it("picks a tag from its row, clearing and refocusing the search", async () => {
    const onValueChange = vi.fn();
    const user = await openPicker({ ...ALL, variant: "sheet", initial: ["top"], onValueChange });
    await user.type(sheetSearch(), "wh");
    await user.click(screen.getByRole("button", { name: /^\S*Whale$/ }));
    expect(onValueChange).toHaveBeenCalledWith(["top", "whale"]);
    expect(sheetSearch()).toHaveValue("");
    expect(sheetSearch()).toHaveFocus();
  });

  it("goes back from the Edit view on Escape, discarding the rename, then closes on a second Escape", async () => {
    const onRename = vi.fn();
    const user = await openPicker({ variant: "sheet", onRename });
    await user.click(screen.getByRole("button", { name: "Edit Whale" }));
    await user.type(screen.getByRole("textbox", { name: "Tag name" }), " pod");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit Whale" })).toHaveFocus();
    expect(onRename).not.toHaveBeenCalled();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Tags/ })).toBeInTheDocument();
  });

  it("leaves the arrow keys and Enter to the search field", async () => {
    const onValueChange = vi.fn();
    const user = await openPicker({ ...ALL, variant: "sheet", onValueChange });
    expect(sheetSearch()).toHaveFocus();
    expect(sheetSearch()).not.toHaveAttribute("aria-controls");
    expect(sheetSearch()).not.toHaveAccessibleDescription();
    await user.keyboard("{ArrowDown}{ArrowRight}{Enter}");
    const list = screen.getByRole("list", { name: "Select a tag or create one" });
    const rows = within(list).getAllByRole("listitem");
    expect(rows).toHaveLength(4);
    expect(rows.filter((row) => row.hasAttribute("data-active"))).toEqual([]);
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("goes back from Tag options on Escape", async () => {
    const user = await openPicker({ variant: "sheet", onReorder: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    expect(screen.getByRole("dialog", { name: "Tag options" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tag options" })).toHaveFocus();
  });

  it("turns the sheet into the tag's Edit view with back, saving a rename on the way back", async () => {
    const onRename = vi.fn();
    const user = await openPicker({ variant: "sheet", onRename, onDelete: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Edit Whale" }));
    const sheet = screen.getByRole("dialog", { name: "Edit Whale" });
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(within(sheet).getByRole("button", { name: "Delete" })).toBeInTheDocument();
    const rename = within(sheet).getByRole("textbox", { name: "Tag name" });
    await user.clear(rename);
    await user.type(rename, "Big whale");
    await user.click(within(sheet).getByRole("button", { name: "Back" }));
    expect(onRename).toHaveBeenCalledWith("whale", { label: "Big whale" });
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
  });

  it("focuses the Edit view's title, naming the tag, and returns focus to its Edit button on Back", async () => {
    const user = await openPicker({ variant: "sheet", onDelete: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Edit Night owl" }));
    expect(screen.getByRole("heading", { name: "Edit Night owl" })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole("button", { name: "Back" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Edit Night owl" })).toHaveFocus();
  });

  it("turns the sheet into a Tag options view with a back button", async () => {
    const user = await openPicker({ variant: "sheet", onReorder: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    const sheet = screen.getByRole("dialog", { name: "Tag options" });
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(within(sheet).queryByRole("combobox")).not.toBeInTheDocument();
    expect(within(sheet).getByRole("button", { name: "Reorder tags" })).toBeInTheDocument();
    await user.click(within(sheet).getByRole("button", { name: "Back" }));
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
    expect(sheetSearch()).toBeInTheDocument();
  });

  it("focuses the Tag options title on open and returns focus to its ⋯ on Back", async () => {
    const user = await openPicker({ variant: "sheet", onReorder: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    expect(screen.getByRole("heading", { name: "Tag options" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: "Tag options" })).toHaveFocus();
  });

  it("puts a full-width Done at the very bottom of the reorder sheet", async () => {
    const user = await openPicker({ variant: "sheet", onReorder: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    await user.click(screen.getByRole("button", { name: "Reorder tags" }));
    const sheet = screen.getByRole("dialog", { name: "Reorder tags" });
    const buttons = within(sheet).getAllByRole("button");
    expect(buttons.at(-1)).toHaveTextContent("Done");
    expect(within(sheet).getAllByRole("button", { name: "Done" })).toHaveLength(1);
    expect(tagList().compareDocumentPosition(buttons.at(-1) as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await user.click(buttons.at(-1) as HTMLElement);
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
  });

  it("goes from Tag options straight into reorder mode", async () => {
    const user = await openPicker({ variant: "sheet", onReorder: vi.fn() });
    await user.click(screen.getByRole("button", { name: "Tag options" }));
    await user.click(screen.getByRole("button", { name: "Reorder tags" }));
    expect(screen.getByRole("dialog", { name: "Reorder tags" })).toBeInTheDocument();
    expect(screen.getByText("Drag tags or use the arrow keys to reorder")).toBeInTheDocument();
  });
});

describe("TagPicker sheet accessibility", () => {
  it("has no violations in the sheet, with an Edit button beside each tag", async () => {
    await openPicker({ ...ALL, variant: "sheet", initial: ["whale"] });
    expect(screen.getByRole("button", { name: "Edit Top spender" })).toBeInTheDocument();
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("has no violations in the Edit view", async () => {
    const user = await openPicker({ ...ALL, variant: "sheet" });
    await user.click(screen.getByRole("button", { name: "Edit Whale" }));
    expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
