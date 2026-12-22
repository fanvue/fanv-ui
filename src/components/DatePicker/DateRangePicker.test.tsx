import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { ChevronDownIcon } from "../Icons/ChevronDownIcon";
import { TableToolbarAction } from "../Table/Table";
import type { DateRangeValue } from "./DateRangePanel";
import { DateRangePicker } from "./DateRangePicker";

const PRESETS = [
  { id: "all", label: "All time" },
  { id: "7d", label: "Last 7 days" },
];

const FEBRUARY = new Date(2026, 1);

function Harness() {
  const [value, setValue] = useState<DateRangeValue>({ type: "preset", presetId: "all" });
  return (
    <DateRangePicker
      aria-label="Date range"
      presets={PRESETS}
      customRangeLabel="Custom range"
      value={value}
      onValueChange={setValue}
      calendarProps={{ startMonth: FEBRUARY, endMonth: FEBRUARY }}
    >
      <TableToolbarAction icon={<ChevronDownIcon />}>Date</TableToolbarAction>
    </DateRangePicker>
  );
}

const trigger = () => screen.getByRole("button", { name: "Date" });
const openPicker = () => userEvent.click(trigger());

describe("DateRangePicker", () => {
  it("opens from the trigger as a dialog with an accessible name", async () => {
    render(<Harness />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await openPicker();
    expect(screen.getByRole("dialog", { name: "Date range" })).toBeInTheDocument();
    expect(screen.getByRole("radiogroup", { name: "Date range" })).toBeInTheDocument();
  });

  it("closes after a preset pick and returns focus to the trigger", async () => {
    render(<Harness />);
    await openPicker();
    await userEvent.click(screen.getByRole("radio", { name: "Last 7 days" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
  });

  it("closes after Apply on a custom range", async () => {
    render(<Harness />);
    await openPicker();
    await userEvent.click(screen.getByRole("radio", { name: "Custom range" }));
    await userEvent.click(screen.getByRole("button", { name: /February 10th/ }));
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes after Cancel on the calendar", async () => {
    render(<Harness />);
    await openPicker();
    await userEvent.click(screen.getByRole("radio", { name: "Custom range" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("drops an unapplied day on Escape and reopens on the applied value", async () => {
    render(<Harness />);
    await openPicker();
    await userEvent.click(screen.getByRole("radio", { name: "Custom range" }));
    await userEvent.click(screen.getByRole("button", { name: /February 10th/ }));
    await userEvent.keyboard("{Escape}");
    await openPicker();
    expect(screen.getByRole("radio", { name: "All time" })).toBeChecked();
    expect(screen.queryByRole("button", { name: "Apply" })).not.toBeInTheDocument();
  });

  it("has no accessibility violations when open", async () => {
    render(<Harness />);
    await openPicker();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
