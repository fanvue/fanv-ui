import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { editButton, input, openPicker, options } from "./TagPicker.testUtils";

describe("TagPicker editing", () => {
  it("shows a ⋯ button on each tag only when an edit callback is set", async () => {
    await openPicker();
    expect(options()).toHaveLength(4);
    expect(editButton("Whale")).not.toBeInTheDocument();
  });

  it("opens the tag menu from ⋯ without picking the tag", async () => {
    const onValueChange = vi.fn();
    const user = await openPicker({ onValueChange, onColourChange: vi.fn() });
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("renames on Enter, splitting a leading emoji from the label", async () => {
    const onRename = vi.fn();
    const user = await openPicker({ onRename });
    await user.click(editButton("Whale") as HTMLElement);
    const rename = screen.getByRole("textbox", { name: "Tag name" });
    expect(rename).toHaveValue("🐳 Whale");
    await user.clear(rename);
    await user.type(rename, "🐋 Big whale{Enter}");
    expect(onRename).toHaveBeenCalledWith("whale", { emoji: "🐋", label: "Big whale" });
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
  });

  it("cancels the rename on Escape, keeping the previous name", async () => {
    const onRename = vi.fn();
    const user = await openPicker({ onRename });
    await user.click(editButton("Whale") as HTMLElement);
    const rename = screen.getByRole("textbox", { name: "Tag name" });
    await user.clear(rename);
    await user.type(rename, "Orca{Escape}");
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Whale" })).toBeInTheDocument();
    expect(onRename).not.toHaveBeenCalled();
  });

  it("does not rename when the name is unchanged", async () => {
    const onRename = vi.fn();
    const user = await openPicker({ onRename });
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.getByRole("textbox", { name: "Tag name" })).toHaveValue("🐳 Whale");
    await user.keyboard("{Enter}");
    expect(onRename).not.toHaveBeenCalled();
  });

  it("changes the colour and marks the current one", async () => {
    const onColourChange = vi.fn();
    const user = await openPicker({ onColourChange });
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.getByRole("button", { name: "Blue" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Purple" })).toHaveAttribute("aria-pressed", "false");
    await user.click(screen.getByRole("button", { name: "Purple" }));
    expect(onColourChange).toHaveBeenCalledWith("whale", "purple");
  });

  it("puts Delete last, after the colours", async () => {
    const user = await openPicker({
      onRename: vi.fn(),
      onColourChange: vi.fn(),
      onDelete: vi.fn(),
    });
    await user.click(editButton("Whale") as HTMLElement);
    const menu = screen.getByRole("dialog", { name: "Edit Whale" });
    const names = within(menu)
      .getAllByRole("button")
      .map((button) => button.textContent);
    expect(names.at(-1)).toBe("Delete");
    expect(names).toContain("Purple");
  });

  it("deletes the tag and closes the menu", async () => {
    const onDelete = vi.fn();
    const user = await openPicker({ initial: ["top"], onDelete });
    await user.click(editButton("Whale") as HTMLElement);
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledWith("whale");
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    expect(input()).toHaveFocus();
  });

  it("opens the active tag's menu with → from the search input", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    await user.keyboard("{ArrowDown}{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "Edit Top spender" })).toBeInTheDocument();
  });

  it("keeps → for the caret while the query has text after it", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    await user.keyboard("wh{ArrowLeft}{ArrowRight}");
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    expect(input()).toHaveValue("wh");
  });
});

describe("TagPicker editing menus", () => {
  it("switches from one tag's menu to another's in one click", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
    await user.click(editButton("Top spender") as HTMLElement);
    expect(screen.getByRole("dialog", { name: "Edit Top spender" })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
  });

  it("closes the open menu when its ⋯ is clicked again", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
    await user.click(editButton("Whale") as HTMLElement);
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Whale" })).toBeInTheDocument();
  });

  it("refocuses the search input when the menu closes", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    await user.click(editButton("Whale") as HTMLElement);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    expect(input()).toHaveFocus();
  });

  it("leaves modified → to the input", async () => {
    const user = await openPicker({ onDelete: vi.fn() });
    for (const key of ["Shift", "Control", "Meta", "Alt"]) {
      await user.keyboard(`{${key}>}{ArrowRight}{/${key}}`);
      expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
    }
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
  });

  it("opens the menu with ← in a right-to-left document", async () => {
    document.documentElement.setAttribute("dir", "rtl");
    try {
      const user = await openPicker({ onDelete: vi.fn() });
      await user.keyboard("{ArrowRight}");
      expect(screen.queryByRole("dialog", { name: "Edit Whale" })).not.toBeInTheDocument();
      await user.keyboard("{ArrowLeft}");
      expect(screen.getByRole("dialog", { name: "Edit Whale" })).toBeInTheDocument();
    } finally {
      document.documentElement.removeAttribute("dir");
    }
  });
});

describe("TagPicker editing accessibility", () => {
  const EDIT = { onRename: vi.fn(), onColourChange: vi.fn(), onDelete: vi.fn() };

  it("has no violations with a ⋯ on every row", async () => {
    await openPicker({ ...EDIT, initial: ["whale"] });
    expect(editButton("Top spender")).toBeInTheDocument();
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("has no violations with the tag menu open", async () => {
    const user = await openPicker({ ...EDIT, initial: ["whale"] });
    await user.click(editButton("Top spender") as HTMLElement);
    expect(await screen.findByRole("dialog", { name: "Edit Top spender" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Tag name" })).toHaveValue("💎 Top spender");
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("tells screen reader users how to edit the highlighted tag", async () => {
    await openPicker(EDIT);
    expect(input()).toHaveAccessibleDescription(
      "Press the right arrow key to edit the highlighted tag.",
    );
    expect(editButton("Whale")).toHaveAttribute("aria-hidden", "true");
  });
});
