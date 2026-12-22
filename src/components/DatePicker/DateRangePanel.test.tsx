import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { DateRangePanel, type DateRangePanelProps } from "./DateRangePanel";

const PRESETS = [
  { id: "all", label: "All time" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

const FEBRUARY = new Date(2026, 1);
const CUSTOM_VALUE: DateRangePanelProps["value"] = {
  type: "custom",
  range: { from: new Date(2026, 1, 10), to: new Date(2026, 1, 12) },
};

function renderPanel(props: Partial<DateRangePanelProps> = {}) {
  const onValueChange = vi.fn();
  const onCancel = vi.fn();
  const view = render(
    <DateRangePanel
      aria-label="Date range"
      presets={PRESETS}
      customRangeLabel="Custom range"
      value={{ type: "preset", presetId: "all" }}
      onValueChange={onValueChange}
      onCancel={onCancel}
      calendarProps={{ startMonth: FEBRUARY, endMonth: FEBRUARY }}
      {...props}
    />,
  );
  return { onValueChange, onCancel, ...view };
}

const openCustomRange = () => userEvent.click(screen.getByRole("radio", { name: "Custom range" }));
const day = (name: RegExp) => screen.getByRole("button", { name });

describe("DateRangePanel", () => {
  describe("API", () => {
    it("names the radio group with aria-label", () => {
      renderPanel();
      expect(screen.getByRole("radiogroup", { name: "Date range" })).toBeInTheDocument();
    });

    it("applies custom className and forwards the ref to the root", () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <DateRangePanel
          ref={ref}
          aria-label="Date range"
          className="custom"
          presets={PRESETS}
          customRangeLabel="Custom range"
          value={{ type: "preset", presetId: "all" }}
          onValueChange={() => {}}
        />,
      );
      expect(screen.getByRole("radiogroup")).toHaveClass("custom");
      expect(ref.current).toBe(screen.getByRole("radiogroup"));
    });

    it("checks only the row of the applied preset", () => {
      renderPanel({ value: { type: "preset", presetId: "7d" } });
      expect(screen.getByRole("radio", { name: "Last 7 days" })).toBeChecked();
      expect(screen.getByRole("radio", { name: "All time" })).not.toBeChecked();
    });

    it("puts the checked row on the soft selected fill with its text and check in their normal colours", () => {
      renderPanel({ value: { type: "preset", presetId: "7d" } });
      const row = screen.getByRole("radio", { name: "Last 7 days" });
      expect(row).toHaveClass(
        "text-content-primary",
        "data-[state=checked]:bg-menu-item-selected",
        "theme-v2:data-[state=checked]:hover:bg-menu-item-selected-hover",
      );
      expect(row.className).not.toContain("inverted");
      const check = row.querySelector("svg");
      expect(check?.getAttribute("class")).not.toContain("text-");
      expect(check?.parentElement).not.toBe(row);
      expect(row.lastElementChild).toBe(check?.parentElement);
    });
  });

  describe("custom range", () => {
    it("renders no custom row without a customRangeLabel", () => {
      renderPanel({ customRangeLabel: undefined });
      expect(screen.getAllByRole("radio")).toHaveLength(PRESETS.length);
      expect(screen.queryByRole("radio", { name: "Custom range" })).not.toBeInTheDocument();
    });

    it("keeps the list when an arrow key moves focus onto Custom range", () => {
      renderPanel();
      const group = screen.getByRole("radiogroup");
      fireEvent.keyDown(group, { key: "ArrowDown" });
      fireEvent.click(screen.getByRole("radio", { name: "Custom range" }));
      expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    });

    it("opens the calendar when Enter is pressed on Custom range", async () => {
      renderPanel();
      act(() => screen.getByRole("radio", { name: "Custom range" }).focus());
      await userEvent.keyboard("{Enter}");
      expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
    });

    it("swaps the list for the calendar with Apply disabled until a day is picked", async () => {
      renderPanel();
      await openCustomRange();
      expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
      await userEvent.click(day(/February 10th/));
      expect(screen.getByRole("button", { name: "Apply" })).toBeEnabled();
    });

    it("emits a one-day range when Apply follows a single click", async () => {
      const { onValueChange } = renderPanel();
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(screen.getByRole("button", { name: "Apply" }));
      const [emitted] = onValueChange.mock.calls[0] ?? [];
      expect(onValueChange).toHaveBeenCalledOnce();
      expect(emitted.type).toBe("custom");
      expect(emitted.range.from.getDate()).toBe(10);
      expect(emitted.range.to.getDate()).toBe(10);
    });

    it("emits the longer range when a second day is picked before Apply", async () => {
      const { onValueChange } = renderPanel();
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(day(/February 12th/));
      await userEvent.click(screen.getByRole("button", { name: "Apply" }));
      const [emitted] = onValueChange.mock.calls[0] ?? [];
      expect(onValueChange).toHaveBeenCalledOnce();
      expect(emitted.range.from.getDate()).toBe(10);
      expect(emitted.range.to.getDate()).toBe(12);
    });

    it("emits nothing before Apply", async () => {
      const { onValueChange } = renderPanel();
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(day(/February 12th/));
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("drops the draft on Cancel and returns to the list with the applied preset checked", async () => {
      const { onValueChange, onCancel } = renderPanel({
        value: { type: "preset", presetId: "7d" },
      });
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
      expect(onValueChange).not.toHaveBeenCalled();
      expect(onCancel).toHaveBeenCalledOnce();
      expect(screen.getByRole("radio", { name: "Last 7 days" })).toBeChecked();
    });

    it("opens on the list with Custom range checked when the value is custom", () => {
      renderPanel({ value: CUSTOM_VALUE });
      expect(screen.getByRole("radio", { name: "Custom range" })).toBeChecked();
      expect(screen.queryByRole("button", { name: "Apply" })).not.toBeInTheDocument();
    });

    it("opens the calendar on the applied range when Custom range is picked", async () => {
      renderPanel({ value: CUSTOM_VALUE });
      await openCustomRange();
      expect(screen.getByRole("button", { name: "Apply" })).toBeEnabled();
      expect(day(/February 10th.*selected/)).toBeInTheDocument();
      expect(day(/February 12th.*selected/)).toBeInTheDocument();
    });

    it("emits a preset picked from the list while a custom range is applied", async () => {
      const { onValueChange } = renderPanel({ value: CUSTOM_VALUE });
      await userEvent.click(screen.getByRole("radio", { name: "Last 7 days" }));
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ type: "preset", presetId: "7d" });
    });

    it("checks Custom range after Cancel from the calendar when the value is custom", async () => {
      renderPanel({ value: CUSTOM_VALUE });
      await openCustomRange();
      await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
      expect(screen.getByRole("radio", { name: "Custom range" })).toBeChecked();
    });

    it("uses the caller's button labels", async () => {
      renderPanel({ applyLabel: "Aplicar", cancelLabel: "Cancelar" });
      await openCustomRange();
      expect(screen.getByRole("button", { name: "Aplicar" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Cancelar" })).toBeInTheDocument();
    });
  });

  describe("draft", () => {
    it("emits each draft range as days are picked, without applying it", async () => {
      const onDraftChange = vi.fn();
      const { onValueChange } = renderPanel({ onDraftChange });
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(day(/February 12th/));
      expect(onDraftChange.mock.calls).toEqual([
        [{ from: new Date(2026, 1, 10), to: new Date(2026, 1, 10) }],
        [{ from: new Date(2026, 1, 10), to: new Date(2026, 1, 12) }],
      ]);
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("emits undefined once every picked day is unpicked", async () => {
      const onDraftChange = vi.fn();
      renderPanel({ onDraftChange });
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(day(/February 10th/));
      expect(onDraftChange.mock.calls).toEqual([
        [{ from: new Date(2026, 1, 10), to: new Date(2026, 1, 10) }],
        [undefined],
      ]);
      expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    });

    it("still applies the range on Apply", async () => {
      const onDraftChange = vi.fn();
      const { onValueChange } = renderPanel({ onDraftChange });
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(day(/February 12th/));
      await userEvent.click(screen.getByRole("button", { name: "Apply" }));
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
        type: "custom",
        range: { from: new Date(2026, 1, 10), to: new Date(2026, 1, 12) },
      });
      expect(onDraftChange).toHaveBeenCalledTimes(2);
    });

    it("does not emit on Cancel", async () => {
      const onDraftChange = vi.fn();
      renderPanel({ onDraftChange });
      await openCustomRange();
      await userEvent.click(day(/February 10th/));
      await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
      expect(onDraftChange).toHaveBeenCalledOnce();
    });
  });

  describe("picking", () => {
    it("emits the preset as soon as a row is clicked", async () => {
      const { onValueChange } = renderPanel();
      await userEvent.click(screen.getByRole("radio", { name: "Last 7 days" }));
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ type: "preset", presetId: "7d" });
    });

    it("emits again when the row that is already applied is clicked", async () => {
      const { onValueChange } = renderPanel();
      await userEvent.click(screen.getByRole("radio", { name: "All time" }));
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ type: "preset", presetId: "all" });
    });

    it("picks the focused row with Enter", async () => {
      const { onValueChange } = renderPanel();
      act(() => screen.getByRole("radio", { name: "Last 7 days" }).focus());
      await userEvent.keyboard("{Enter}");
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ type: "preset", presetId: "7d" });
    });

    it("ignores the click Radix fires when an arrow key moves focus, until the key is released", () => {
      const { onValueChange } = renderPanel();
      const group = screen.getByRole("radiogroup");
      const row = screen.getByRole("radio", { name: "Last 7 days" });
      fireEvent.keyDown(group, { key: "ArrowDown" });
      fireEvent.click(row);
      expect(onValueChange).not.toHaveBeenCalled();
      fireEvent.keyUp(group, { key: "ArrowDown" });
      fireEvent.click(row);
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ type: "preset", presetId: "7d" });
    });

    it("moves focus with the arrow keys and picks the focused row with Space", async () => {
      const { onValueChange } = renderPanel();
      await userEvent.tab();
      expect(screen.getByRole("radio", { name: "All time" })).toHaveFocus();
      await userEvent.keyboard("{ArrowDown}");
      await waitFor(() => expect(screen.getByRole("radio", { name: "Last 7 days" })).toHaveFocus());
      await userEvent.keyboard(" ");
      expect(onValueChange).toHaveBeenLastCalledWith({ type: "preset", presetId: "7d" });
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations in the list view", async () => {
      const { container } = renderPanel();
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations in the calendar view", async () => {
      const { container } = renderPanel({ value: CUSTOM_VALUE });
      await openCustomRange();
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
