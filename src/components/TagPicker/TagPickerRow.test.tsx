import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ReorderActions } from "../../utils/useReorderDrag";
import type { TagPickerOption } from "./TagField";
import { editButton } from "./TagPicker.testUtils";
import { TagPickerRow } from "./TagPickerRow";

const WHALE: TagPickerOption = { value: "whale", label: "Whale", colour: "blue" };

const MENU = {
  editLabel: "Edit Whale",
  renameLabel: "Tag name",
  deleteLabel: "Delete",
  coloursLabel: "Colours",
  colourNames: {
    gray: "Gray",
    blue: "Blue",
    teal: "Teal",
    green: "Green",
    amber: "Amber",
    red: "Red",
    pink: "Pink",
    purple: "Purple",
  },
  onDelete: () => {},
};

const REORDER: ReorderActions = {
  registerItem: vi.fn(),
  registerGhost: vi.fn(),
  startDrag: vi.fn(() => true),
  updateDrag: vi.fn(),
  endDrag: vi.fn(),
  moveItem: vi.fn(),
  instructionsId: "move-instructions",
};

function renderRow(props: Partial<Parameters<typeof TagPickerRow>[0]> = {}) {
  const handlers = { onChoose: vi.fn(), onHover: vi.fn(), onMenuOpenChange: vi.fn() };
  render(
    <div role="listbox" aria-label="Tags">
      <TagPickerRow
        id="row-0"
        row={{ kind: "option", option: WHALE }}
        isActive={false}
        isSheet={false}
        createLabel="Create"
        showHandle={false}
        onMenuClosed={() => {}}
        {...handlers}
        {...props}
      />
    </div>,
  );
  return handlers;
}

describe("TagPickerRow", () => {
  it("picks the tag on click", async () => {
    const { onChoose } = renderRow();
    await userEvent.setup().click(screen.getByRole("option", { name: "Whale" }));
    expect(onChoose).toHaveBeenCalledTimes(1);
  });

  it("shows the Create row with the new tag and no tag actions", () => {
    renderRow({
      row: { kind: "create", name: { label: "Orca" } },
      menu: MENU,
      showHandle: true,
      reorder: REORDER,
    });
    expect(screen.getByRole("option")).toHaveTextContent("CreateOrca");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("opens the tag menu from ⋯ without picking the tag", async () => {
    const { onChoose, onMenuOpenChange } = renderRow({ menu: MENU });
    await userEvent.setup().click(editButton("Whale") as HTMLElement);
    expect(onMenuOpenChange).toHaveBeenCalledWith(true);
    expect(onChoose).not.toHaveBeenCalled();
  });

  it("hides the drag handle from assistive technology", () => {
    renderRow({ showHandle: true, reorder: REORDER });
    expect(screen.getByRole("option", { name: "Whale" })).toBeInTheDocument();
    const handle = document.querySelector("[data-reorder-value='whale'] svg")?.parentElement;
    expect(handle).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("button", { name: /Move/ })).not.toBeInTheDocument();
  });

  it("only lets the drag handle take hits on devices that can hover", () => {
    renderRow({ showHandle: true, reorder: REORDER });
    const handle = document.querySelector("[data-reorder-value='whale'] svg")?.parentElement;
    expect(handle).toHaveClass("pointer-events-none", "[@media(hover:hover)]:pointer-events-auto");
  });
});
