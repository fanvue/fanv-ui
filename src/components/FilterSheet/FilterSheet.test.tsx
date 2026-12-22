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

function PlatformSheet({
  onReset = vi.fn(),
  onConfirm = vi.fn(),
}: {
  onReset?: () => void;
  onConfirm?: (value: string[]) => void;
}) {
  const [open, setOpen] = React.useState(true);
  const [applied, setApplied] = React.useState<string[]>(["instagram"]);
  const [draft, setDraft] = React.useState<string[]>(applied);
  return (
    <>
      <p data-testid="applied">{applied.join(",")}</p>
      <FilterSheet
        open={open}
        onOpenChange={(next) => {
          if (!next) setDraft(applied);
          setOpen(next);
        }}
        title="Platform"
        resetLabel="Reset"
        onReset={() => {
          onReset();
          setDraft([]);
        }}
        resetDisabled={draft.length === 0}
        confirmLabel="Confirm"
        onConfirm={() => {
          onConfirm(draft);
          setApplied(draft);
        }}
        closeLabel="Close"
      >
        <FilterSheetCheckList
          aria-label="Platform"
          options={PLATFORMS}
          value={draft}
          onValueChange={setDraft}
        />
      </FilterSheet>
    </>
  );
}

describe("FilterSheet", () => {
  it("names the sheet after the filter, with Reset and Confirm at the bottom", () => {
    render(<PlatformSheet />);
    const sheet = screen.getByRole("dialog", { name: "Platform" });

    expect(within(sheet).getByRole("button", { name: "Reset" })).toBeEnabled();
    expect(within(sheet).getByRole("button", { name: "Confirm" })).toBeEnabled();
    expect(within(sheet).getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("applies the picks only on Confirm, then closes", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<PlatformSheet onConfirm={onConfirm} />);

    await user.click(screen.getByRole("checkbox", { name: "TikTok" }));
    expect(screen.getByTestId("applied")).toHaveTextContent(/^instagram$/);
    await user.click(screen.getByRole("button", { name: "Confirm" }));

    expect(onConfirm).toHaveBeenCalledWith(["instagram", "tiktok"]);
    expect(screen.getByTestId("applied")).toHaveTextContent("instagram,tiktok");
    expect(screen.queryByRole("dialog", { name: "Platform" })).not.toBeInTheDocument();
  });

  it("drops the picks when closed without Confirm", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<PlatformSheet onConfirm={onConfirm} />);

    await user.click(screen.getByRole("checkbox", { name: "TikTok" }));
    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByTestId("applied")).toHaveTextContent(/^instagram$/);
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
        confirmLabel="Confirm"
        onConfirm={vi.fn()}
      >
        <p>Options</p>
      </FilterSheet>,
    );

    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("lets the caller send focus back to its opener on close", async () => {
    const user = userEvent.setup();
    function SearchWithSheet() {
      const searchRef = React.useRef<HTMLInputElement>(null);
      const [open, setOpen] = React.useState(true);
      return (
        <>
          <input ref={searchRef} aria-label="Search" />
          <FilterSheet
            open={open}
            onOpenChange={setOpen}
            title="Tags"
            resetLabel="Reset"
            onReset={vi.fn()}
            confirmLabel="Confirm"
            onConfirm={vi.fn()}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              searchRef.current?.focus();
            }}
          >
            <p>Options</p>
          </FilterSheet>
        </>
      );
    }
    render(<SearchWithSheet />);
    expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
  });

  it("reports each new set of values once, in order", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <FilterSheetCheckList
        aria-label="Platform"
        options={PLATFORMS}
        value={["instagram"]}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("checkbox", { name: "TikTok" }));
    await user.click(screen.getByRole("checkbox", { name: "Instagram" }));

    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenNthCalledWith(1, ["instagram", "tiktok"]);
    expect(onValueChange).toHaveBeenNthCalledWith(2, []);
  });

  it("names the check list group and passes its ref and attributes through", () => {
    const ref = React.createRef<HTMLFieldSetElement>();
    render(
      <FilterSheetCheckList
        ref={ref}
        aria-label="Platform"
        data-testid="platforms"
        options={PLATFORMS}
        value={[]}
        onValueChange={vi.fn()}
      />,
    );

    const group = screen.getByRole("group", { name: "Platform" });
    expect(ref.current).toBe(group);
    expect(group).toHaveAttribute("data-testid", "platforms");
  });

  it("keeps an aria-describedby passed by the caller and forwards its ref to the panel", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <>
        <p id="platform-hint">Pick any</p>
        <FilterSheet
          ref={ref}
          open
          onOpenChange={() => {}}
          title="Platform"
          resetLabel="Reset"
          onReset={vi.fn()}
          confirmLabel="Confirm"
          onConfirm={vi.fn()}
          aria-describedby="platform-hint"
        >
          <p>Options</p>
        </FilterSheet>
      </>,
    );

    const sheet = screen.getByRole("dialog", { name: "Platform" });
    expect(sheet).toHaveAttribute("aria-describedby", "platform-hint");
    expect(ref.current).toBe(sheet);
  });

  it("has no accessibility violations", async () => {
    render(<PlatformSheet />);

    expect(await axe(document.body)).toHaveNoViolations();
  });
});
