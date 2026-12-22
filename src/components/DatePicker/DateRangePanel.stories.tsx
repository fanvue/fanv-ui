import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Button } from "../Button/Button";
import { DateRangePanel, type DateRangeValue } from "./DateRangePanel";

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
    const picker = canvas.getByRole("grid").closest("[data-mode]")?.parentElement;
    if (!picker) throw new Error("No DatePicker around the grid");
    const styles = getComputedStyle(picker);
    await expect(styles.padding).toBe("0px");
    await expect(styles.borderWidth).toBe("0px");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.boxShadow).toBe("none");
  },
};

export const HostConfirm: Story = {
  render: (args) => {
    const [value, setValue] = useState<DateRangeValue>(args.value);
    const [draft, setDraft] = useState<DateRangeValue>(args.value);
    const applied =
      value.type === "preset"
        ? value.presetId
        : `${value.range.from.toDateString()} to ${value.range.to.toDateString()}`;
    return (
      <div className="flex w-72 flex-col gap-4">
        <DateRangePanel
          {...args}
          value={draft}
          onValueChange={setDraft}
          onDraftChange={(range) => setDraft(range ? { type: "custom", range } : value)}
        />
        <Button variant="primary" size="40" onClick={() => setValue(draft)}>
          Confirm
        </Button>
        <p className="typography-body-small-14px-regular text-content-secondary">
          Applied: {applied}
        </p>
      </div>
    );
  },
};
