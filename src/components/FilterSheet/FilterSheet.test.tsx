import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { FilterSheet, FilterSheetCheckList } from "./FilterSheet";

const PLATFORMS = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
];

function PlatformSheet({ onReset = vi.fn() }: { onReset?: () => void }) {
  const [picked, setPicked] = React.useState<string[]>(["instagram"]);
  return (
    <FilterSheet
      open
      onOpenChange={() => {}}
      title="Platform"
      resetLabel="Reset"
      onReset={() => {
        onReset();
        setPicked([]);
      }}
      resetDisabled={picked.length === 0}
      closeLabel="Close"
    >
      <FilterSheetCheckList
        aria-label="Platform"
        options={PLATFORMS}
        value={picked}
        onValueChange={setPicked}
      />
    </FilterSheet>
  );
}

describe("FilterSheet", () => {
  it("names the sheet after the filter and puts Reset beside the close button", () => {
    render(<PlatformSheet />);
    const sheet = screen.getByRole("dialog", { name: "Platform" });

    expect(within(sheet).getByRole("button", { name: "Reset" })).toBeEnabled();
    expect(within(sheet).getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("ticks and unticks options and reports the new values", async () => {
    const user = userEvent.setup();
    render(<PlatformSheet />);

    await user.click(screen.getByRole("checkbox", { name: "TikTok" }));
    await user.click(screen.getByRole("checkbox", { name: "Instagram" }));

    expect(screen.getByRole("checkbox", { name: "TikTok" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Instagram" })).not.toBeChecked();
  });

  it("calls onReset and disables Reset once nothing is picked", async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();
    render(<PlatformSheet onReset={onReset} />);

    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: "Instagram" })).not.toBeChecked();
  });

  it("keeps focus inside the sheet when Reset disables itself", async () => {
    const user = userEvent.setup();
    render(<PlatformSheet />);

    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByRole("dialog", { name: "Platform" })).toHaveFocus();
  });

  it("does not put focus on Reset when the sheet opens", () => {
    render(<PlatformSheet />);

    expect(screen.getByRole("button", { name: "Reset" })).not.toHaveFocus();
    expect(screen.getByRole("dialog", { name: "Platform" })).toContainElement(
      document.activeElement as HTMLElement,
    );
  });

  it("asks to close from the close button", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <FilterSheet
        open
        onOpenChange={onOpenChange}
        title="Tags"
        resetLabel="Reset"
        onReset={vi.fn()}
      >
        <p>Options</p>
      </FilterSheet>,
    );

    await user.click(screen.getByRole("button", { name: "Close drawer" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("has no accessibility violations", async () => {
    render(<PlatformSheet />);

    expect(await axe(document.body)).toHaveNoViolations();
  });
});
