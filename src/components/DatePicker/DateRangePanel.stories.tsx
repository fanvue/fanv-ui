import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Button } from "../Button/Button";
import { DateRangePanel, type DateRangeValue } from "./DateRangePanel";
import { pickerStyles } from "./pickerStyles";

const PRESETS = [
  { id: "all", label: "All time" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

const meta = {
  title: "Components/DateRangePanel",
  component: DateRangePanel,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    "aria-label": "Date range",
    presets: PRESETS,
    customRangeLabel: "Custom range",
    value: { type: "preset", presetId: "all" },
    onValueChange: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState<DateRangeValue>(args.value);
    return <DateRangePanel {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof DateRangePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PresetApplied: Story = {
  args: { value: { type: "preset", presetId: "30d" } },
};

export const CustomRangeApplied: Story = {
  args: {
    value: {
      type: "custom",
      range: { from: new Date(2026, 1, 9), to: new Date(2026, 1, 19) },
    },
  },
};

export const CustomRangeCalendar: Story = {
  args: CustomRangeApplied.args,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Custom range" }));
    const styles = pickerStyles(canvas.getByRole("grid"));
    await expect(styles.padding).toBe("0px");
    await expect(styles.borderWidth).toBe("0px");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.boxShadow).toBe("none");
  },
};

const FEBRUARY = new Date(2026, 1);

export const HostConfirm: Story = {
  args: { calendarProps: { startMonth: FEBRUARY, endMonth: FEBRUARY } },
  render: (args) => {
    const [applied, setApplied] = useState<DateRangeValue>(args.value);
    const [picked, setPicked] = useState<DateRangeValue>(args.value);
    const [draft, setDraft] = useState<{ from: Date; to: Date }>();
    const pick = (value: DateRangeValue) => {
      setPicked(value);
      setDraft(undefined);
    };
    const confirm = () => {
      const next: DateRangeValue = draft ? { type: "custom", range: draft } : picked;
      pick(next);
      setApplied(next);
    };
    return (
      <div className="flex w-72 flex-col gap-4">
        <DateRangePanel
          {...args}
          value={picked}
          onValueChange={pick}
          onDraftChange={setDraft}
          onCancel={() => setDraft(undefined)}
        />
        <Button variant="primary" size="40" onClick={confirm}>
          Confirm
        </Button>
        <p className="typography-body-small-14px-regular text-content-secondary">
          Applied:{" "}
          {applied.type === "preset"
            ? applied.presetId
            : `${applied.range.from.toDateString()} to ${applied.range.to.toDateString()}`}
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const click = (role: string, name: string | RegExp) =>
      userEvent.click(canvas.getByRole(role, { name }));

    await click("radio", "Custom range");
    await click("button", /February 10th/);
    await click("button", "Confirm");
    await expect(
      canvas.getByText("Applied: Tue Feb 10 2026 to Tue Feb 10 2026"),
    ).toBeInTheDocument();

    await click("button", "Cancel");
    await click("radio", "Last 7 days");
    await click("radio", "Custom range");
    await click("button", /February 12th/);
    await click("button", "Cancel");
    await click("button", "Confirm");
    await expect(canvas.getByText("Applied: 7d")).toBeInTheDocument();
  },
};
