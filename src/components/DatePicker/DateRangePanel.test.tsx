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

function renderPanel(props: Partial<DateRangePanelProps> = {}) {
  const onValueChange = vi.fn();
  const view = render(
    <DateRangePanel
      aria-label="Date range"
      presets={PRESETS}
      value={{ type: "preset", presetId: "all" }}
      onValueChange={onValueChange}
      {...props}
    />,
  );
  return { onValueChange, ...view };
}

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

    it("checks no row for a custom range", () => {
      renderPanel({
        value: {
          type: "custom",
          range: { from: new Date(2026, 1, 10), to: new Date(2026, 1, 12) },
        },
      });
      expect(screen.queryByRole("radio", { checked: true })).not.toBeInTheDocument();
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
    it("has no accessibility violations", async () => {
      const { container } = renderPanel();
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
